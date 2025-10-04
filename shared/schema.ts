import { sql } from "drizzle-orm";
import { pgTable, text, varchar, timestamp, jsonb, boolean, integer } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

export const users = pgTable("users", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  username: text("username").notNull().unique(),
  email: varchar("email").unique(),
  password: text("password"),
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow(),
});

export const platforms = pgTable("platforms", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  name: text("name").notNull(),
  type: text("type").notNull(), // 'openai', 'anthropic', 'gemini', 'mistral', 'perplexity', 'manus', etc.
  apiKey: text("api_key"),
  isEnabled: boolean("is_enabled").default(true),
  status: text("status").default("offline"), // 'online', 'offline', 'connecting'
  userId: varchar("user_id").references(() => users.id),
  config: jsonb("config").default({}),
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow(),
});

// Collaborative workspaces
export const workspaces = pgTable("workspaces", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  name: text("name").notNull(),
  description: text("description"),
  ownerId: varchar("owner_id").references(() => users.id),
  isPublic: boolean("is_public").default(false),
  allowCrossChaining: boolean("allow_cross_chaining").default(true), // Allow AI responses to be auto-forwarded
  settings: jsonb("settings").default({}),
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow(),
});

// Workspace membership and permissions
export const workspaceMembers = pgTable("workspace_members", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  workspaceId: varchar("workspace_id").references(() => workspaces.id),
  userId: varchar("user_id").references(() => users.id),
  role: text("role").default("member"), // 'owner', 'admin', 'member', 'viewer'
  permissions: jsonb("permissions").default({}), // granular permissions
  joinedAt: timestamp("joined_at").defaultNow(),
});

export const conversations = pgTable("conversations", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  userId: varchar("user_id").references(() => users.id),
  workspaceId: varchar("workspace_id").references(() => workspaces.id),
  title: text("title"),
  isShared: boolean("is_shared").default(false),
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow(),
});

// Cross-platform message chains
export const messageChains = pgTable("message_chains", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  workspaceId: varchar("workspace_id").references(() => workspaces.id),
  chainOrder: integer("chain_order").default(0),
  sourceType: text("source_type").notNull(), // 'user', 'platform'
  sourcePlatformId: varchar("source_platform_id").references(() => platforms.id),
  targetPlatformId: varchar("target_platform_id").references(() => platforms.id),
  triggerCondition: text("trigger_condition").default("automatic"), // 'automatic', 'manual', 'conditional'
  isActive: boolean("is_active").default(true),
  createdAt: timestamp("created_at").defaultNow(),
});

export const messages = pgTable("messages", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  conversationId: varchar("conversation_id").references(() => conversations.id),
  content: text("content").notNull(),
  type: text("type").notNull(), // 'user', 'assistant', 'system'
  authorId: varchar("author_id").references(() => users.id), // Who created this message
  authorType: text("author_type").default("user"), // 'user', 'platform', 'system'
  sourcePlatformId: varchar("source_platform_id").references(() => platforms.id), // If from AI platform
  isChained: boolean("is_chained").default(false), // If this is part of a cross-platform chain
  chainId: varchar("chain_id").references(() => messageChains.id),
  metadata: jsonb("metadata").default({}),
  createdAt: timestamp("created_at").defaultNow(),
});

export const platformResponses = pgTable("platform_responses", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  messageId: varchar("message_id").references(() => messages.id),
  platformId: varchar("platform_id").references(() => platforms.id),
  content: text("content"),
  status: text("status").default("pending"), // 'pending', 'completed', 'error'
  error: text("error"),
  responseTime: integer("response_time"), // in milliseconds
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow(),
});

// Scheduled tasks for automation
export const scheduledTasks = pgTable("scheduled_tasks", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  userId: varchar("user_id").references(() => users.id),
  workspaceId: varchar("workspace_id").references(() => workspaces.id),
  name: text("name").notNull(),
  description: text("description"),
  messageContent: text("message_content").notNull(),
  targetPlatforms: jsonb("target_platforms").notNull(), // Array of platform IDs
  scheduleType: text("schedule_type").notNull(), // "once", "daily", "weekly", "monthly", "cron"
  scheduleValue: text("schedule_value").notNull(), // Date/time or cron expression
  timezone: text("timezone").default("UTC"),
  isActive: boolean("is_active").default(true),
  lastExecuted: timestamp("last_executed"),
  nextExecution: timestamp("next_execution"),
  executionCount: integer("execution_count").default(0),
  maxExecutions: integer("max_executions"), // null = unlimited
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow(),
});

// Task execution history
export const taskExecutions = pgTable("task_executions", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  taskId: varchar("task_id").references(() => scheduledTasks.id),
  conversationId: varchar("conversation_id").references(() => conversations.id),
  status: text("status").notNull(), // "pending", "running", "completed", "failed"
  startTime: timestamp("start_time").defaultNow(),
  endTime: timestamp("end_time"),
  responseCount: integer("response_count").default(0),
  averageResponseTime: integer("average_response_time"), // in milliseconds
  errors: jsonb("errors"), // Array of error messages
  results: jsonb("results"), // Platform responses summary
  createdAt: timestamp("created_at").defaultNow(),
});

// Response time notifications and preferences
export const responseTimeNotifications = pgTable("response_time_notifications", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  userId: varchar("user_id").references(() => users.id),
  workspaceId: varchar("workspace_id").references(() => workspaces.id),
  platformId: varchar("platform_id").references(() => platforms.id),
  thresholdMs: integer("threshold_ms").notNull(), // Alert if response time exceeds this
  notificationMethods: jsonb("notification_methods").notNull(), // ["realtime", "email", "push"]
  isActive: boolean("is_active").default(true),
  createdAt: timestamp("created_at").defaultNow(),
});

// Real-time response tracking
export const responseMetrics = pgTable("response_metrics", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  messageId: varchar("message_id").references(() => messages.id),
  platformId: varchar("platform_id").references(() => platforms.id),
  responseTime: integer("response_time").notNull(), // in milliseconds
  status: text("status").notNull(), // "success", "timeout", "error"
  timestamp: timestamp("timestamp").defaultNow(),
  workspaceId: varchar("workspace_id").references(() => workspaces.id),
  userId: varchar("user_id").references(() => users.id),
});

// Insert schemas
export const insertUserSchema = createInsertSchema(users).pick({
  username: true,
  email: true,
  password: true,
});

export const insertPlatformSchema = createInsertSchema(platforms).pick({
  name: true,
  type: true,
  apiKey: true,
  isEnabled: true,
  userId: true,
  config: true,
});

export const insertConversationSchema = createInsertSchema(conversations).pick({
  userId: true,
  workspaceId: true,
  title: true,
  isShared: true,
});

export const insertMessageSchema = createInsertSchema(messages).pick({
  conversationId: true,
  content: true,
  type: true,
  authorId: true,
  authorType: true,
  sourcePlatformId: true,
  isChained: true,
  chainId: true,
  metadata: true,
});

export const insertPlatformResponseSchema = createInsertSchema(platformResponses).pick({
  messageId: true,
  platformId: true,
  content: true,
  status: true,
  error: true,
  responseTime: true,
});

export const insertWorkspaceSchema = createInsertSchema(workspaces).pick({
  name: true,
  description: true,
  ownerId: true,
  isPublic: true,
  allowCrossChaining: true,
  settings: true,
});

export const insertWorkspaceMemberSchema = createInsertSchema(workspaceMembers).pick({
  workspaceId: true,
  userId: true,
  role: true,
  permissions: true,
});

export const insertMessageChainSchema = createInsertSchema(messageChains).pick({
  workspaceId: true,
  chainOrder: true,
  sourceType: true,
  sourcePlatformId: true,
  targetPlatformId: true,
  triggerCondition: true,
  isActive: true,
});

export const insertScheduledTaskSchema = createInsertSchema(scheduledTasks).pick({
  userId: true,
  workspaceId: true,
  name: true,
  description: true,
  messageContent: true,
  targetPlatforms: true,
  scheduleType: true,
  scheduleValue: true,
  timezone: true,
  isActive: true,
  maxExecutions: true,
});

export const insertTaskExecutionSchema = createInsertSchema(taskExecutions).pick({
  taskId: true,
  conversationId: true,
  status: true,
  endTime: true,
  responseCount: true,
  averageResponseTime: true,
  errors: true,
  results: true,
});

export const insertResponseTimeNotificationSchema = createInsertSchema(responseTimeNotifications).pick({
  userId: true,
  workspaceId: true,
  platformId: true,
  thresholdMs: true,
  notificationMethods: true,
  isActive: true,
});

export const insertResponseMetricsSchema = createInsertSchema(responseMetrics).pick({
  messageId: true,
  platformId: true,
  responseTime: true,
  status: true,
  workspaceId: true,
  userId: true,
});

// Types
export type InsertUser = z.infer<typeof insertUserSchema>;
export type User = typeof users.$inferSelect;

export type InsertPlatform = z.infer<typeof insertPlatformSchema>;
export type Platform = typeof platforms.$inferSelect;

export type InsertConversation = z.infer<typeof insertConversationSchema>;
export type Conversation = typeof conversations.$inferSelect;

export type InsertMessage = z.infer<typeof insertMessageSchema>;
export type Message = typeof messages.$inferSelect;

export type InsertPlatformResponse = z.infer<typeof insertPlatformResponseSchema>;
export type PlatformResponse = typeof platformResponses.$inferSelect;

export type InsertWorkspace = z.infer<typeof insertWorkspaceSchema>;
export type Workspace = typeof workspaces.$inferSelect;

export type InsertWorkspaceMember = z.infer<typeof insertWorkspaceMemberSchema>;
export type WorkspaceMember = typeof workspaceMembers.$inferSelect;

export type InsertMessageChain = z.infer<typeof insertMessageChainSchema>;
export type MessageChain = typeof messageChains.$inferSelect;

export type InsertScheduledTask = z.infer<typeof insertScheduledTaskSchema>;
export type ScheduledTask = typeof scheduledTasks.$inferSelect;

export type InsertTaskExecution = z.infer<typeof insertTaskExecutionSchema>;
export type TaskExecution = typeof taskExecutions.$inferSelect;

export type InsertResponseTimeNotification = z.infer<typeof insertResponseTimeNotificationSchema>;
export type ResponseTimeNotification = typeof responseTimeNotifications.$inferSelect;

export type InsertResponseMetrics = z.infer<typeof insertResponseMetricsSchema>;
export type ResponseMetrics = typeof responseMetrics.$inferSelect;

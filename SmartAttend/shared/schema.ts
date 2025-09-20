import { sql, relations } from "drizzle-orm";
import { pgTable, text, varchar, integer, timestamp, boolean, decimal } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

// Users table for authentication
export const users = pgTable("users", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  email: text("email").notNull().unique(),
  password: text("password").notNull(),
  name: text("name").notNull(),
  role: text("role").notNull().default("teacher"), // teacher or admin
  createdAt: timestamp("created_at").defaultNow(),
});

// Students table
export const students = pgTable("students", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  name: text("name").notNull(),
  rollNumber: text("roll_number").notNull().unique(),
  email: text("email").notNull().unique(),
  profilePhoto: text("profile_photo"), // URL to profile photo
  isActive: boolean("is_active").default(true),
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow(),
});

// Classes table
export const classes = pgTable("classes", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  name: text("name").notNull(),
  room: text("room"),
  schedule: text("schedule"), // JSON string of schedule
  isActive: boolean("is_active").default(true),
  createdAt: timestamp("created_at").defaultNow(),
});

// Class enrollments (many-to-many relationship between students and classes)
export const classEnrollments = pgTable("class_enrollments", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  studentId: varchar("student_id").notNull().references(() => students.id),
  classId: varchar("class_id").notNull().references(() => classes.id),
  enrolledAt: timestamp("enrolled_at").defaultNow(),
});

// Attendance sessions (each time attendance is taken)
export const attendanceSessions = pgTable("attendance_sessions", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  classId: varchar("class_id").notNull().references(() => classes.id),
  takenBy: varchar("taken_by").notNull().references(() => users.id),
  sessionDate: timestamp("session_date").defaultNow(),
  imageUrl: text("image_url"), // URL to uploaded classroom image
  notes: text("notes"),
  createdAt: timestamp("created_at").defaultNow(),
});

// Individual attendance records
export const attendanceRecords = pgTable("attendance_records", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  sessionId: varchar("session_id").notNull().references(() => attendanceSessions.id),
  studentId: varchar("student_id").notNull().references(() => students.id),
  status: text("status").notNull(), // present, absent, late
  confidence: decimal("confidence"), // AI recognition confidence (0-100)
  recognizedAt: timestamp("recognized_at"),
  notes: text("notes"),
  createdAt: timestamp("created_at").defaultNow(),
});

// Relations
export const userRelations = relations(users, ({ many }) => ({
  attendanceSessions: many(attendanceSessions),
}));

export const studentRelations = relations(students, ({ many }) => ({
  enrollments: many(classEnrollments),
  attendanceRecords: many(attendanceRecords),
}));

export const classRelations = relations(classes, ({ many }) => ({
  enrollments: many(classEnrollments),
  attendanceSessions: many(attendanceSessions),
}));

export const classEnrollmentRelations = relations(classEnrollments, ({ one }) => ({
  student: one(students, {
    fields: [classEnrollments.studentId],
    references: [students.id],
  }),
  class: one(classes, {
    fields: [classEnrollments.classId],
    references: [classes.id],
  }),
}));

export const attendanceSessionRelations = relations(attendanceSessions, ({ one, many }) => ({
  class: one(classes, {
    fields: [attendanceSessions.classId],
    references: [classes.id],
  }),
  takenByUser: one(users, {
    fields: [attendanceSessions.takenBy],
    references: [users.id],
  }),
  attendanceRecords: many(attendanceRecords),
}));

export const attendanceRecordRelations = relations(attendanceRecords, ({ one }) => ({
  session: one(attendanceSessions, {
    fields: [attendanceRecords.sessionId],
    references: [attendanceSessions.id],
  }),
  student: one(students, {
    fields: [attendanceRecords.studentId],
    references: [students.id],
  }),
}));

// Zod schemas for validation
export const insertUserSchema = createInsertSchema(users).pick({
  email: true,
  password: true,
  name: true,
  role: true,
});

export const insertStudentSchema = createInsertSchema(students).pick({
  name: true,
  rollNumber: true,
  email: true,
  profilePhoto: true,
});

export const insertClassSchema = createInsertSchema(classes).pick({
  name: true,
  room: true,
  schedule: true,
});

export const insertAttendanceSessionSchema = createInsertSchema(attendanceSessions).pick({
  classId: true,
  takenBy: true,
  sessionDate: true,
  imageUrl: true,
  notes: true,
});

export const insertAttendanceRecordSchema = createInsertSchema(attendanceRecords).pick({
  sessionId: true,
  studentId: true,
  status: true,
  confidence: true,
  recognizedAt: true,
  notes: true,
});

// Type exports
export type User = typeof users.$inferSelect;
export type InsertUser = z.infer<typeof insertUserSchema>;
export type Student = typeof students.$inferSelect;
export type InsertStudent = z.infer<typeof insertStudentSchema>;
export type Class = typeof classes.$inferSelect;
export type InsertClass = z.infer<typeof insertClassSchema>;
export type AttendanceSession = typeof attendanceSessions.$inferSelect;
export type InsertAttendanceSession = z.infer<typeof insertAttendanceSessionSchema>;
export type AttendanceRecord = typeof attendanceRecords.$inferSelect;
export type InsertAttendanceRecord = z.infer<typeof insertAttendanceRecordSchema>;
export type ClassEnrollment = typeof classEnrollments.$inferSelect;

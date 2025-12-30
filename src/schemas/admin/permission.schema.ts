import { z } from "zod";

// Permission Details Schema
export const permissionDetailsSchema = z.object({
  permissionName: z.string().min(1, "Permission Name is required"),
  module: z.string().min(1, "Module is required"),
  description: z.string().optional(),
  status: z.string().min(1, "Status is required"),
});

export type PermissionDetailsFormData = z.infer<typeof permissionDetailsSchema>;


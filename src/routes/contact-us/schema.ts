import { z } from "zod";

export const formSchema = z.object({
  username: z.string()
    .min(2, { message: "Username must be at least 2 characters long" })
    .max(50, { message: "Username must be at most 50 characters long" }),

  phoneNum: z.string()
    .regex(/^\d{10,15}$/, { message: "Phone number must be 10–15 digits" }),

  email: z.string()
    .email({ message: "Invalid email address" }),

  howDidYouHearUs: z.string().optional(),

  message: z.string()
    .min(10, { message: "Message must be at least 10 characters long" })
    .max(1000, { message: "Message must be at most 1000 characters long" }),
});

export type FormSchema = z.infer<typeof formSchema>;

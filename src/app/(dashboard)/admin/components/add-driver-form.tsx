"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Button } from "@/components/ui/button";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { useToast } from "@/hooks/use-toast";

const indianPhoneNumberRegex = /^\+91[1-9]\d{9}$/;

const formSchema = z.object({
  name: z.string().min(2, {
    message: "Name must be at least 2 characters.",
  }),
  contact: z.string().regex(indianPhoneNumberRegex, {
    message: "Must be a valid Indian phone number (e.g., +911234567890).",
  }),
  licenseNumber: z.string().min(5, {
    message: "License number must be at least 5 characters.",
  }),
});

export default function AddDriverForm() {
    const { toast } = useToast();
    const form = useForm<z.infer<typeof formSchema>>({
        resolver: zodResolver(formSchema),
        defaultValues: {
            name: "",
            contact: "",
            licenseNumber: "",
        },
    });

    function onSubmit(values: z.infer<typeof formSchema>) {
        // NOTE: This is a UI demonstration.
        // In a real application, you would create a server action here 
        // to save the data to your database.
        console.log("New Driver Data:", values);
        toast({
            title: "Driver Added (Simulated)",
            description: `${values.name} has been added to the list.`,
        });
        
        // Here you would typically close the dialog.
        // This requires passing down a function from the parent `DriverManagement` component.
        // For simplicity, we are just logging and showing a toast.
    }

    return (
        <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
            <FormField
            control={form.control}
            name="name"
            render={({ field }) => (
                <FormItem>
                <FormLabel>Full Name</FormLabel>
                <FormControl>
                    <Input placeholder="John Doe" {...field} />
                </FormControl>
                <FormMessage />
                </FormItem>
            )}
            />
            <FormField
            control={form.control}
            name="contact"
            render={({ field }) => (
                <FormItem>
                <FormLabel>Contact Phone</FormLabel>
                <FormControl>
                    <Input placeholder="+911234567890" {...field} />
                </FormControl>
                <FormMessage />
                </FormItem>
            )}
            />
            <FormField
            control={form.control}
            name="licenseNumber"
            render={({ field }) => (
                <FormItem>
                <FormLabel>Driver's License No.</FormLabel>
                <FormControl>
                    <Input placeholder="DL12345678" {...field} />
                </FormControl>
                <FormMessage />
                </FormItem>
            )}
            />
            <Button type="submit" className="w-full">Save Driver</Button>
        </form>
        </Form>
    );
}

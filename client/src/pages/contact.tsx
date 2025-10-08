import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { useMutation } from "@tanstack/react-query";
import { MapPin, Phone, Mail, MessageSquare } from "lucide-react";
import { FaWhatsapp } from "react-icons/fa";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { useToast } from "@/hooks/use-toast";
import { apiRequest } from "@/lib/queryClient";

const contactFormSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters"),
  email: z.string().email("Please enter a valid email"),
  phone: z.string().min(10, "Please enter a valid phone number"),
  message: z.string().min(10, "Message must be at least 10 characters"),
});

type ContactFormValues = z.infer<typeof contactFormSchema>;

export default function Contact() {
  const { toast } = useToast();
  const [isSubmitting, setIsSubmitting] = useState(false);

  const form = useForm<ContactFormValues>({
    resolver: zodResolver(contactFormSchema),
    defaultValues: {
      name: "",
      email: "",
      phone: "",
      message: "",
    },
  });

  const contactMutation = useMutation({
    mutationFn: async (data: ContactFormValues) => {
      return apiRequest("/api/contact", {
        method: "POST",
        body: JSON.stringify(data),
      });
    },
    onSuccess: () => {
      toast({
        title: "Message Sent Successfully!",
        description: "We'll get back to you as soon as possible.",
      });
      form.reset();
      setIsSubmitting(false);
    },
    onError: () => {
      toast({
        title: "Error",
        description: "Failed to send message. Please try again.",
        variant: "destructive",
      });
      setIsSubmitting(false);
    },
  });

  const onSubmit = (data: ContactFormValues) => {
    setIsSubmitting(true);
    contactMutation.mutate(data);
  };

  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <div className="bg-gradient-to-br from-sapphire via-navy to-charcoal text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-4" data-testid="contact-title">
            Contact Us
          </h1>
          <p className="text-lg md:text-xl text-white/90 max-w-3xl mx-auto" data-testid="contact-subtitle">
            We'd love to hear from you. Whether you have questions about our gemstones, 
            need a custom jewelry design, or are interested in a business partnership, 
            our team is here to help.
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Contact Form */}
          <div>
            <h2 className="text-3xl font-bold text-charcoal mb-6" data-testid="contact-form-title">
              Send Us a Message
            </h2>
            <Form {...form}>
              <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                <FormField
                  control={form.control}
                  name="name"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="text-navy">Name</FormLabel>
                      <FormControl>
                        <Input
                          placeholder="Your Name"
                          {...field}
                          className="border-navy/30 focus:border-sapphire"
                          data-testid="input-name"
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="email"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="text-navy">Email</FormLabel>
                      <FormControl>
                        <Input
                          type="email"
                          placeholder="your.email@example.com"
                          {...field}
                          className="border-navy/30 focus:border-sapphire"
                          data-testid="input-email"
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="phone"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="text-navy">Phone</FormLabel>
                      <FormControl>
                        <Input
                          type="tel"
                          placeholder="+94 XX XXX XXXX"
                          {...field}
                          className="border-navy/30 focus:border-sapphire"
                          data-testid="input-phone"
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="message"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="text-navy">Message</FormLabel>
                      <FormControl>
                        <Textarea
                          placeholder="Tell us about your inquiry..."
                          className="min-h-32 border-navy/30 focus:border-sapphire resize-none"
                          {...field}
                          data-testid="input-message"
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <Button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full bg-gold hover:bg-yellow-600 text-charcoal font-semibold py-6 text-lg"
                  data-testid="button-submit"
                >
                  {isSubmitting ? "Sending..." : "Send Message"}
                </Button>
              </form>
            </Form>
          </div>

          {/* Contact Information */}
          <div>
            <h2 className="text-3xl font-bold text-charcoal mb-6" data-testid="contact-info-title">
              Get in Touch
            </h2>
            
            <div className="space-y-6 mb-8">
              <div className="flex items-start space-x-4">
                <div className="w-12 h-12 bg-sapphire rounded-full flex items-center justify-center flex-shrink-0">
                  <MapPin className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h3 className="font-bold text-charcoal mb-1">Address</h3>
                  <p className="text-navy" data-testid="contact-address">
                    57/1 Dhamaradara Road<br />
                    Attidiya, Dehiwala<br />
                    Sri Lanka
                  </p>
                </div>
              </div>

              <div className="flex items-start space-x-4">
                <div className="w-12 h-12 bg-emerald rounded-full flex items-center justify-center flex-shrink-0">
                  <Phone className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h3 className="font-bold text-charcoal mb-1">Phone</h3>
                  <a 
                    href="tel:+94764265786" 
                    className="text-navy hover:text-sapphire transition-colors"
                    data-testid="contact-phone"
                  >
                    +94 76 426 5786
                  </a>
                </div>
              </div>

              <div className="flex items-start space-x-4">
                <div className="w-12 h-12 bg-green-500 rounded-full flex items-center justify-center flex-shrink-0">
                  <FaWhatsapp className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h3 className="font-bold text-charcoal mb-1">WhatsApp</h3>
                  <a 
                    href="https://wa.me/94783635973" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="text-navy hover:text-green-600 transition-colors"
                    data-testid="contact-whatsapp"
                  >
                    +94 78 363 5973
                  </a>
                </div>
              </div>

              <div className="flex items-start space-x-4">
                <div className="w-12 h-12 bg-gold rounded-full flex items-center justify-center flex-shrink-0">
                  <Mail className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h3 className="font-bold text-charcoal mb-1">Email</h3>
                  <a 
                    href="mailto:manidara2024@gmail.com" 
                    className="text-navy hover:text-sapphire transition-colors"
                    data-testid="contact-email"
                  >
                    manidara2024@gmail.com
                  </a>
                </div>
              </div>
            </div>

            <div className="bg-gradient-to-br from-ivory to-pearl p-6 rounded-xl border border-gold/30">
              <div className="flex items-center mb-3">
                <MessageSquare className="w-5 h-5 text-sapphire mr-2" />
                <h3 className="font-bold text-charcoal">Business Hours</h3>
              </div>
              <p className="text-navy text-sm">
                Monday - Saturday: 9:00 AM - 6:00 PM<br />
                Sunday: By Appointment Only
              </p>
            </div>
          </div>
        </div>

        {/* Google Map */}
        <div className="mt-12">
          <h2 className="text-3xl font-bold text-charcoal mb-6 text-center">Visit Our Showroom</h2>
          <div className="rounded-xl overflow-hidden shadow-luxury" data-testid="contact-map">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3961.2876944844976!2d79.87951707499824!3d6.856144193127844!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3ae25b1b1b1b1b1b%3A0x1b1b1b1b1b1b1b1b!2sDhamaradara%20Rd%2C%20Dehiwala-Mount%20Lavinia!5e0!3m2!1sen!2slk!4v1234567890123!5m2!1sen!2slk"
              width="100%"
              height="450"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Luminous Nexus Location"
            />
          </div>
        </div>

        {/* Company Info */}
        <div className="mt-12 text-center">
          <div className="inline-block bg-gradient-to-r from-sapphire via-emerald to-gold p-0.5 rounded-xl">
            <div className="bg-white px-8 py-6 rounded-xl">
              <h3 className="text-2xl font-bold text-charcoal mb-2">Luminous Nexus (Pvt) Ltd</h3>
              <p className="text-navy">Your Trusted Partner in Ceylon Gemstones & Fine Jewelry</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { insertConsultationSchema, type InsertConsultation } from "@shared/schema";
import { apiRequest } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Gem, Phone, Mail, MapPin } from "lucide-react";

export default function ContactForm() {
  const { toast } = useToast();
  const queryClient = useQueryClient();

  const form = useForm<InsertConsultation>({
    resolver: zodResolver(insertConsultationSchema),
    defaultValues: {
      firstName: "",
      lastName: "",
      email: "",
      country: "",
      interest: "",
      message: "",
    },
  });

  const submitConsultation = useMutation({
    mutationFn: async (data: InsertConsultation) => {
      return await apiRequest('POST', '/api/consultation', data);
    },
    onSuccess: () => {
      toast({
        title: "Consultation Request Submitted",
        description: "Thank you for your interest. Our experts will contact you within 24 hours.",
      });
      form.reset();
      queryClient.invalidateQueries({ queryKey: ['/api/consultation'] });
    },
    onError: (error: any) => {
      toast({
        variant: "destructive",
        title: "Submission Failed",
        description: error.message || "Failed to submit consultation request. Please try again.",
      });
    },
  });

  const onSubmit = (data: InsertConsultation) => {
    submitConsultation.mutate(data);
  };

  return (
    <section id="contact" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          <div>
            <h2 className="text-4xl font-serif font-bold text-charcoal mb-6" data-testid="contact-title">
              Expert Consultation
            </h2>
            <p className="text-lg text-navy mb-8 leading-relaxed" data-testid="contact-description">
              Connect with our Ceylon gem experts for personalized consultation. Whether you're seeking 
              investment-grade gemstones, custom jewelry design, or expanding your collection, we provide 
              expert guidance tailored to European collectors.
            </p>
            
            <div className="space-y-6 mb-8">
              <div className="flex items-center" data-testid="service-gemstone">
                <Gem className="h-8 w-8 text-sapphire mr-4" />
                <div>
                  <h4 className="font-semibold text-charcoal">Gemstone Consultation</h4>
                  <p className="text-navy">Expert guidance on Ceylon gem selection and investment</p>
                </div>
              </div>
              <div className="flex items-center" data-testid="service-jewelry">
                <div className="h-8 w-8 text-gold mr-4 flex items-center justify-center">
                  <svg className="h-6 w-6" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>
                  </svg>
                </div>
                <div>
                  <h4 className="font-semibold text-charcoal">Custom Jewelry Design</h4>
                  <p className="text-navy">Bespoke creations featuring your chosen Ceylon gems</p>
                </div>
              </div>
              <div className="flex items-center" data-testid="service-authentication">
                <div className="h-8 w-8 text-emerald mr-4 flex items-center justify-center">
                  <svg className="h-6 w-6" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"/>
                  </svg>
                </div>
                <div>
                  <h4 className="font-semibold text-charcoal">Authentication Services</h4>
                  <p className="text-navy">Professional certification and appraisal services</p>
                </div>
              </div>
            </div>
            
            <div className="bg-ivory p-6 rounded-2xl">
              <h4 className="font-serif font-bold text-charcoal mb-4">Contact Information</h4>
              <div className="space-y-3">
                <p className="flex items-center text-navy" data-testid="contact-phone">
                  <Phone className="h-5 w-5 text-sapphire mr-3" />
                  +94 (0) 764265786
                </p>
                <p className="flex items-center text-navy" data-testid="contact-email">
                  <Mail className="h-5 w-5 text-emerald mr-3" />
                  manidara2024@gmail.com
                </p>
                <p className="flex items-center text-navy" data-testid="contact-address">
                  <MapPin className="h-5 w-5 text-ruby mr-3" />
                  57/1 Dhamadara Road, Rathmalana, Sri Lanka
                </p>
              </div>
            </div>
          </div>
          
          <div>
            <Form {...form}>
              <form 
                onSubmit={form.handleSubmit(onSubmit)} 
                className="bg-ivory p-8 rounded-2xl shadow-gem"
                data-testid="consultation-form"
              >
                <h3 className="text-2xl font-serif font-bold text-charcoal mb-6">Request Consultation</h3>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                  <FormField
                    control={form.control}
                    name="firstName"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="text-charcoal font-medium">First Name</FormLabel>
                        <FormControl>
                          <Input 
                            placeholder="Your first name" 
                            {...field} 
                            data-testid="input-first-name"
                            className="focus:ring-2 focus:ring-sapphire focus:border-transparent"
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={form.control}
                    name="lastName"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="text-charcoal font-medium">Last Name</FormLabel>
                        <FormControl>
                          <Input 
                            placeholder="Your last name" 
                            {...field}
                            data-testid="input-last-name"
                            className="focus:ring-2 focus:ring-sapphire focus:border-transparent"
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </div>
                
                <FormField
                  control={form.control}
                  name="email"
                  render={({ field }) => (
                    <FormItem className="mb-6">
                      <FormLabel className="text-charcoal font-medium">Email Address</FormLabel>
                      <FormControl>
                        <Input 
                          type="email" 
                          placeholder="your.email@example.com" 
                          {...field}
                          data-testid="input-email"
                          className="focus:ring-2 focus:ring-sapphire focus:border-transparent"
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                
                <FormField
                  control={form.control}
                  name="country"
                  render={({ field }) => (
                    <FormItem className="mb-6">
                      <FormLabel className="text-charcoal font-medium">Country</FormLabel>
                      <Select onValueChange={field.onChange} defaultValue={field.value}>
                        <FormControl>
                          <SelectTrigger data-testid="select-country" className="focus:ring-2 focus:ring-sapphire focus:border-transparent">
                            <SelectValue placeholder="Select your country" />
                          </SelectTrigger>
                        </FormControl>
                        <SelectContent>
                          <SelectItem value="united-kingdom">United Kingdom</SelectItem>
                          <SelectItem value="germany">Germany</SelectItem>
                          <SelectItem value="france">France</SelectItem>
                          <SelectItem value="switzerland">Switzerland</SelectItem>
                          <SelectItem value="italy">Italy</SelectItem>
                          <SelectItem value="netherlands">Netherlands</SelectItem>
                          <SelectItem value="other">Other European Country</SelectItem>
                        </SelectContent>
                      </Select>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                
                <FormField
                  control={form.control}
                  name="interest"
                  render={({ field }) => (
                    <FormItem className="mb-6">
                      <FormLabel className="text-charcoal font-medium">Interest</FormLabel>
                      <Select onValueChange={field.onChange} defaultValue={field.value}>
                        <FormControl>
                          <SelectTrigger data-testid="select-interest" className="focus:ring-2 focus:ring-sapphire focus:border-transparent">
                            <SelectValue placeholder="Select your interest" />
                          </SelectTrigger>
                        </FormControl>
                        <SelectContent>
                          <SelectItem value="investment-gemstones">Investment Gemstones</SelectItem>
                          <SelectItem value="custom-jewelry">Custom Jewelry Design</SelectItem>
                          <SelectItem value="gem-collection">Ceylon Gem Collection</SelectItem>
                          <SelectItem value="authentication">Gem Authentication</SelectItem>
                          <SelectItem value="general">General Inquiry</SelectItem>
                        </SelectContent>
                      </Select>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                
                <FormField
                  control={form.control}
                  name="message"
                  render={({ field }) => (
                    <FormItem className="mb-6">
                      <FormLabel className="text-charcoal font-medium">Message</FormLabel>
                      <FormControl>
                        <Textarea 
                          rows={4}
                          placeholder="Tell us about your requirements or questions..."
                          {...field}
                          data-testid="textarea-message"
                          className="focus:ring-2 focus:ring-sapphire focus:border-transparent"
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                
                <Button 
                  type="submit" 
                  className="w-full bg-gold hover:bg-gold-dark text-white py-4 rounded-lg font-semibold text-lg transition-all duration-300 transform hover:scale-105 shadow-gem"
                  disabled={submitConsultation.isPending}
                  data-testid="submit-consultation"
                >
                  {submitConsultation.isPending ? "Submitting..." : "Submit Consultation Request"}
                </Button>
              </form>
            </Form>
          </div>
        </div>
      </div>
    </section>
  );
}

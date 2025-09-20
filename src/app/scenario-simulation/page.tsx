'use client';

import { useState } from 'react';
import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import * as z from 'zod';
import {
  scenarioSimulation,
  type ScenarioSimulationOutput,
} from '@/ai/flows/scenario-simulation';
import { Button } from '@/components/ui/button';
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import { Textarea } from '@/components/ui/textarea';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { LoaderCircle, Wand2, Lightbulb } from 'lucide-react';

const formSchema = z.object({
  scenario: z
    .string()
    .min(10, { message: 'Please describe the scenario in more detail.' }),
  supplyChainDetails: z
    .string()
    .min(10, { message: 'Please provide more supply chain details.' }),
});

export default function ScenarioSimulationPage() {
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<ScenarioSimulationOutput | null>(null);

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      scenario: 'A major cyclone hits the Port of Chennai, India.',
      supplyChainDetails:
        'We source 80% of our electronic components from suppliers in and around Chennai. Final assembly is in Vietnam.',
    },
  });

  async function onSubmit(values: z.infer<typeof formSchema>) {
    setLoading(true);
    setResult(null);
    try {
      const response = await scenarioSimulation(values);
      setResult(response);
    } catch (error) {
      console.error('Error running simulation:', error);
      // Here you would typically show a toast notification
    }
    setLoading(false);
  }

  return (
    <div className="grid gap-6 lg:grid-cols-2">
      <Card>
        <CardHeader>
          <CardTitle>Scenario Simulation</CardTitle>
          <CardDescription>
            Run 'What-if' simulations to assess the impact of potential
            disruptions.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
              <FormField
                control={form.control}
                name="scenario"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Disruption Scenario</FormLabel>
                    <FormControl>
                      <Textarea
                        placeholder="e.g., Political unrest in Taiwan stops all chip exports."
                        className="resize-none"
                        {...field}
                      />
                    </FormControl>
                    <FormDescription>
                      Describe a potential event that could impact your supply
                      chain.
                    </FormDescription>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="supplyChainDetails"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Your Supply Chain Details</FormLabel>
                    <FormControl>
                      <Textarea
                        placeholder="e.g., We rely on three main suppliers from Taiwan for our custom SoCs..."
                        className="resize-none"
                        {...field}
                      />
                    </FormControl>
                    <FormDescription>
                      Provide relevant details about your suppliers, routes, and
                      products.
                    </FormDescription>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <Button type="submit" disabled={loading}>
                {loading ? (
                  <LoaderCircle className="mr-2 h-4 w-4 animate-spin" />
                ) : (
                  <Wand2 className="mr-2 h-4 w-4" />
                )}
                Run Simulation
              </Button>
            </form>
          </Form>
        </CardContent>
      </Card>
      <div className="space-y-6">
        {loading && (
          <Card className="flex h-full items-center justify-center">
            <div className="flex flex-col items-center gap-2 text-muted-foreground">
              <LoaderCircle className="h-10 w-10 animate-spin text-primary" />
              <p className="font-semibold">Analyzing Impact...</p>
              <p className="text-sm">
                AI is running thousands of possibilities.
              </p>
            </div>
          </Card>
        )}
        {result && (
          <Card className="bg-gradient-to-br from-primary/10 to-background">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Wand2 className="h-5 w-5 text-primary" />
                AI-Generated Analysis
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <h3 className="font-semibold text-lg mb-2">Predicted Impact</h3>
                <p className="text-sm text-foreground/80">
                  {result.predictedImpact}
                </p>
              </div>
              <div className="border-t pt-4">
                <h3 className="font-semibold text-lg mb-2 flex items-center gap-2">
                  <Lightbulb className="h-5 w-5 text-accent" />
                  Suggested Actions
                </h3>
                <p className="text-sm text-foreground/80 whitespace-pre-line">
                  {result.suggestedActions}
                </p>
              </div>
            </CardContent>
          </Card>
        )}
         {!loading && !result && (
          <Card className="flex h-full items-center justify-center border-dashed">
            <div className="flex flex-col items-center gap-2 text-muted-foreground">
              <Wand2 className="h-10 w-10" />
              <p className="font-semibold">Simulation results will appear here</p>
              <p className="text-sm text-center max-w-xs">Fill out the form and run the simulation to see AI-powered predictions.</p>
            </div>
          </Card>
        )}
      </div>
    </div>
  );
}

'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import * as z from 'zod';
import {
  getAlternateSupplierSuggestions,
  type AlternateSupplierSuggestionsOutput,
} from '@/ai/supply-chain-ai/alternate-supplier-suggestions';
import { Button } from '@/components/ui/button';
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { LoaderCircle, Users, Wand2 } from 'lucide-react';
import { Progress } from '@/components/ui/progress';
import { format, parseISO } from 'date-fns';

const formSchema = z.object({
  currentSupplier: z.string().min(1, 'Required'),
  partName: z.string().min(1, 'Required'),
  quantityNeeded: z.coerce.number().min(1, 'Must be at least 1'),
  deliveryDate: z.string().min(1, 'Required'),
  location: z.string().min(1, 'Required'),
  reasonForSeekingAlternate: z.string().min(1, 'Required'),
});

export default function AlternateSuppliersPage() {
  const [loading, setLoading] = useState(false);
  const [result, setResult] =
    useState<AlternateSupplierSuggestionsOutput | null>(null);
  const router = useRouter();

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      currentSupplier: 'ChipCo Taiwan',
      partName: 'X-25 AI Accelerator SoC',
      quantityNeeded: 10000,
      deliveryDate: new Date(
        Date.now() + 30 * 24 * 60 * 60 * 1000
      ).toISOString().split('T')[0],
      location: 'Guadalajara, Mexico',
      reasonForSeekingAlternate: 'Production halt due to regional tensions.',
    },
  });

  async function onSubmit(values: z.infer<typeof formSchema>) {
    setLoading(true);
    setResult(null);
    try {
      const response = await getAlternateSupplierSuggestions(values);
      setResult(response);
    } catch (error) {
      console.error('Error getting suggestions:', error);
    }
    setLoading(false);
  }

  function handleSupplierClick(supplier: AlternateSupplierSuggestionsOutput['suggestions'][0]) {
    const query = new URLSearchParams({
      supplierName: supplier.supplierName,
      partName: form.getValues('partName'),
      quantity: form.getValues('quantityNeeded').toString(),
      pricePerUnit: supplier.pricePerUnit.toString(),
      estimatedDelivery: supplier.estimatedDeliveryDate,
    });
    router.push(`/smart-contracts?${query.toString()}`);
  }

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle>Find Alternate Suppliers</CardTitle>
          <CardDescription>
            Use AI to find and evaluate alternate suppliers when disruptions
            occur.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
              <div className="grid md:grid-cols-2 gap-4">
                <FormField
                  control={form.control}
                  name="partName"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Part Name</FormLabel>
                      <FormControl>
                        <Input {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="currentSupplier"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Current Supplier</FormLabel>
                      <FormControl>
                        <Input {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                 <FormField
                  control={form.control}
                  name="quantityNeeded"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Quantity Needed</FormLabel>
                      <FormControl>
                        <Input type="number" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                 <FormField
                  control={form.control}
                  name="deliveryDate"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Required Delivery Date</FormLabel>
                      <FormControl>
                        <Input type="date" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                 <FormField
                  control={form.control}
                  name="location"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Delivery Location</FormLabel>
                      <FormControl>
                        <Input {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                 <FormField
                  control={form.control}
                  name="reasonForSeekingAlternate"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Reason for Search</FormLabel>
                      <FormControl>
                        <Input {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </div>

              <Button type="submit" disabled={loading}>
                {loading ? (
                  <LoaderCircle className="mr-2 h-4 w-4 animate-spin" />
                ) : (
                  <Wand2 className="mr-2 h-4 w-4" />
                )}
                Find Suppliers
              </Button>
            </form>
          </Form>
        </CardContent>
      </Card>

      {loading && (
        <div className="flex flex-col items-center gap-2 text-muted-foreground py-10">
            <LoaderCircle className="h-10 w-10 animate-spin text-primary" />
            <p className="font-semibold">Searching for suppliers...</p>
            <p className="text-sm">AI is analyzing market data and supplier records.</p>
        </div>
      )}
      
      {result && (
        <Card>
          <CardHeader>
            <CardTitle>AI-Powered Supplier Suggestions</CardTitle>
            <CardDescription>
              Based on your requirements, here are some potential alternatives. Click a supplier to draft a smart contract.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Supplier</TableHead>
                  <TableHead>Est. Delivery</TableHead>
                  <TableHead className="text-right">Price/Unit</TableHead>
                  <TableHead>Reliability</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {result.suggestions.map((s, i) => (
                  <TableRow key={i} onClick={() => handleSupplierClick(s)} className="cursor-pointer">
                    <TableCell>
                      <div className="font-medium">{s.supplierName}</div>
                      <div className="text-xs text-muted-foreground">{s.notes}</div>
                    </TableCell>
                    <TableCell>{format(parseISO(s.estimatedDeliveryDate), "MMM d, yyyy")}</TableCell>
                    <TableCell className="text-right">${s.pricePerUnit.toFixed(2)}</TableCell>
                    <TableCell>
                        <div className="flex items-center gap-2">
                            <Progress value={s.reliabilityScore * 100} className="w-20 h-2" />
                            <span>{(s.reliabilityScore * 100).toFixed(0)}%</span>
                        </div>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      )}

      {!loading && !result && (
        <div className="text-center text-muted-foreground py-10 border-2 border-dashed rounded-lg">
            <Users className="mx-auto h-12 w-12" />
            <h3 className="mt-2 text-sm font-semibold">Supplier suggestions will appear here</h3>
            <p className="mt-1 text-sm">Fill out the form to get AI-powered recommendations.</p>
        </div>
      )}

    </div>
  );
}

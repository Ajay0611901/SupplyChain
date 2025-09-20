
'use client';

import { Suspense, useState } from 'react';
import { useSearchParams } from 'next/navigation';
import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import * as z from 'zod';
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
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { FileText, Rocket, LoaderCircle, Check, Fingerprint } from 'lucide-react';
import { format, parseISO } from 'date-fns';
import {
  logContractToBlockchain,
  type LogContractToBlockchainOutput,
} from '@/ai/supply-chain-ai/log-contract-to-blockchain';

const formSchema = z.object({
  supplierName: z.string(),
  partName: z.string(),
  quantity: z.coerce.number(),
  pricePerUnit: z.coerce.number(),
  deliveryDeadline: z.string(),
  paymentTerms: z.string().min(1, 'Required'),
  inspectionPeriodDays: z.coerce.number().min(0),
});

function SmartContractForm() {
  const searchParams = useSearchParams();
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<LogContractToBlockchainOutput | null>(null);

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      supplierName: searchParams.get('supplierName') || '',
      partName: searchParams.get('partName') || '',
      quantity: Number(searchParams.get('quantity')) || 1000,
      pricePerUnit: Number(searchParams.get('pricePerUnit')) || 0,
      deliveryDeadline: searchParams.get('estimatedDelivery') ? format(parseISO(searchParams.get('estimatedDelivery') as string), 'yyyy-MM-dd') : '',
      paymentTerms: 'Net 30 days after successful delivery and inspection.',
      inspectionPeriodDays: 7,
    },
  });

  async function onSubmit(values: z.infer<typeof formSchema>) {
    setLoading(true);
    setResult(null);
    try {
      const response = await logContractToBlockchain(values);
      setResult(response);
    } catch (error) {
        console.error('Blockchain verification failed:', error);
        const errorResult: LogContractToBlockchainOutput = {
            status: 'error',
            transactionHash: '',
            verifiedAt: '',
            message: error instanceof Error ? error.message : 'An unknown error occurred.',
        };
        setResult(errorResult);
    }
    setLoading(false);
  }

  const totalValue = form.watch('quantity') * form.watch('pricePerUnit');
  const hasSupplier = !!searchParams.get('supplierName');

  return (
    <div className="space-y-6">
       {!hasSupplier && (
        <Card className="text-center text-muted-foreground py-10 border-2 border-dashed">
            <CardContent className="flex flex-col items-center gap-2">
              <FileText className="mx-auto h-12 w-12" />
              <h3 className="mt-2 text-sm font-semibold">No supplier selected</h3>
              <p className="mt-1 text-sm">Please find an alternate supplier first to draft a contract.</p>
              <Button variant="outline" asChild className="mt-4">
                  <a href="/alternate-suppliers">Find Suppliers</a>
              </Button>
            </CardContent>
        </Card>
      )}
      <Card>
        <CardHeader>
          <CardTitle>Draft Smart Contract</CardTitle>
          <CardDescription>
            Define the terms for an automated, secure agreement on the blockchain.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
              <div className="grid lg:grid-cols-2 gap-6">
                <Card className="bg-muted/30">
                  <CardHeader>
                    <CardTitle className="text-lg">Agreement Details</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <FormField
                      control={form.control}
                      name="partName"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Part Name</FormLabel>
                          <FormControl>
                            <Input {...field} readOnly={!hasSupplier} />
                          </FormControl>
                        </FormItem>
                      )}
                    />
                    <FormField
                      control={form.control}
                      name="supplierName"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Supplier</FormLabel>
                          <FormControl>
                            <Input {...field} readOnly={!hasSupplier} />
                          </FormControl>
                        </FormItem>
                      )}
                    />
                     <div className="grid grid-cols-2 gap-4">
                        <FormField
                        control={form.control}
                        name="quantity"
                        render={({ field }) => (
                            <FormItem>
                            <FormLabel>Quantity</FormLabel>
                            <FormControl>
                                <Input type="number" {...field} readOnly={!hasSupplier} />
                            </FormControl>
                             <FormMessage />
                            </FormItem>
                        )}
                        />
                        <FormField
                        control={form.control}
                        name="pricePerUnit"
                        render={({ field }) => (
                            <FormItem>
                            <FormLabel>Price/Unit ($)</FormLabel>
                            <FormControl>
                                <Input type="number" step="0.01" {...field} readOnly={!hasSupplier} />
                            </FormControl>
                             <FormMessage />
                            </FormItem>
                        )}
                        />
                     </div>
                     <div className="border-t pt-4">
                        <p className="font-semibold">Total Contract Value:</p>
                        <p className="text-2xl font-bold text-primary">${totalValue.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</p>
                     </div>
                  </CardContent>
                </Card>
                <Card>
                    <CardHeader>
                        <CardTitle className="text-lg">Contract Terms</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                        <FormField
                            control={form.control}
                            name="deliveryDeadline"
                            render={({ field }) => (
                                <FormItem>
                                <FormLabel>Delivery Deadline</FormLabel>
                                <FormControl>
                                    <Input type="date" {...field} readOnly={!hasSupplier} />
                                </FormControl>
                                 <FormMessage />
                                </FormItem>
                            )}
                        />
                        <FormField
                            control={form.control}
                            name="paymentTerms"
                            render={({ field }) => (
                                <FormItem>
                                <FormLabel>Payment Terms</FormLabel>
                                <FormControl>
                                    <Textarea className="resize-none" {...field} readOnly={!hasSupplier} />
                                </FormControl>
                                 <FormMessage />
                                </FormItem>
                            )}
                        />
                        <FormField
                            control={form.control}
                            name="inspectionPeriodDays"
                            render={({ field }) => (
                                <FormItem>
                                <FormLabel>Inspection Period (Days)</FormLabel>
                                <FormControl>
                                    <Input type="number" {...field} readOnly={!hasSupplier} />
                                </FormControl>
                                <FormDescription>Days to inspect goods after delivery before payment release.</FormDescription>
                                 <FormMessage />
                                </FormItem>
                            )}
                        />
                    </CardContent>
                </Card>
              </div>

                {result?.status === 'success' ? (
                <div className="w-full p-3 bg-green-500/10 border border-green-500/20 rounded-lg">
                  <div className="flex items-center gap-2 mb-1">
                    <Check className="h-4 w-4 text-green-600" />
                    <p className="font-semibold text-green-700 dark:text-green-400">
                      Contract Verified on Ledger
                    </p>
                  </div>
                  <p className="text-xs text-muted-foreground break-all">
                    Hash: {result.transactionHash}
                  </p>
                   <p className="text-xs text-muted-foreground mt-1">
                    Verified at: {format(parseISO(result.verifiedAt), "MMM d, yyyy HH:mm:ss")}
                  </p>
                </div>
              ) : (
                <Button type="submit" disabled={loading || !hasSupplier}>
                    {loading ? (
                    <LoaderCircle className="mr-2 h-4 w-4 animate-spin" />
                    ) : (
                    <Rocket className="mr-2 h-4 w-4" />
                    )}
                    {loading ? 'Deploying...' : 'Deploy Smart Contract'}
                </Button>
              )}

              {result?.status === 'error' && (
                <div className="mt-2 text-sm text-destructive">
                    Deployment Failed: {result.message}
                </div>
              )}
            </form>
          </Form>
        </CardContent>
      </Card>
    </div>
  );
}


export default function SmartContractsPage() {
    return (
        <Suspense fallback={<div>Loading...</div>}>
            <SmartContractForm />
        </Suspense>
    )
}

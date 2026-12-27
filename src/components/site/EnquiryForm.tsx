import { Info } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { courses, site } from "@/lib/site-data";

/**
 * Display-only admission enquiry form. It intentionally does not submit, store
 * or send anything until the site is approved and a destination is chosen.
 */
export function EnquiryForm() {
  return (
    <form
      noValidate
      onSubmit={(e) => e.preventDefault()}
      aria-describedby="enquiry-status"
      className="rounded-3xl border border-border bg-card p-6 shadow-card sm:p-8"
    >
      <h3 className="text-2xl font-semibold">Admission enquiry</h3>
      <p
        id="enquiry-status"
        role="note"
        className="mt-4 flex gap-3 rounded-xl bg-sun-soft p-4 text-sm font-medium text-accent-foreground"
      >
        <Info className="mt-0.5 size-4 shrink-0 text-primary" aria-hidden="true" />
        <span>
          This form is a preview and is not active yet — nothing you type here is sent or saved. To
          enquire now, please call{" "}
          <a href={site.phones[0].href} className="font-bold text-primary underline-offset-2 hover:underline">
            {site.phones[0].label}
          </a>
          .
        </span>
      </p>

      <div className="mt-6 grid gap-5 sm:grid-cols-2">
        <div className="space-y-2">
          <Label htmlFor="enq-name">Student's name</Label>
          <Input id="enq-name" autoComplete="off" placeholder="Full name" />
        </div>
        <div className="space-y-2">
          <Label htmlFor="enq-phone">Phone number</Label>
          <Input id="enq-phone" type="tel" inputMode="tel" autoComplete="off" placeholder="10-digit mobile" />
        </div>
        <div className="space-y-2">
          <Label htmlFor="enq-class">Current class</Label>
          <Select>
            <SelectTrigger id="enq-class" className="w-full">
              <SelectValue placeholder="Select class" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="xi">Class XI</SelectItem>
              <SelectItem value="xii">Class XII</SelectItem>
              <SelectItem value="dropper">Dropper (Class XII passed)</SelectItem>
            </SelectContent>
          </Select>
        </div>
        <div className="space-y-2">
          <Label htmlFor="enq-course">Interested in</Label>
          <Select>
            <SelectTrigger id="enq-course" className="w-full">
              <SelectValue placeholder="Select course" />
            </SelectTrigger>
            <SelectContent>
              {courses.map((c) => (
                <SelectItem key={c.id} value={c.id}>
                  {c.title}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
        <div className="space-y-2 sm:col-span-2">
          <Label htmlFor="enq-message">Message (optional)</Label>
          <Textarea id="enq-message" rows={4} placeholder="Anything you'd like us to know" />
        </div>
      </div>

      <Button type="button" disabled size="lg" className="mt-6 w-full rounded-full text-base font-bold">
        Send enquiry — not active yet
      </Button>
    </form>
  );
}

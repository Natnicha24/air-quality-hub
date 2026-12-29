import { Field } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { CalendarIcon } from "@/icons";
import flatpickr from "flatpickr";
import { useEffect, useRef } from "react";

interface IDatePickerInput {
  value?: string;
  onChange?: (value: string) => void;
  placeholder?: string;
  /** earliest selectable date, 'YYYY-MM-DD' */
  minDate?: string;
  /** latest selectable date, 'YYYY-MM-DD' */
  maxDate?: string;
}

export default function DatePickerInput({
  value,
  onChange,
  placeholder = "YYYY-MM-DD",
  minDate,
  maxDate,
}: IDatePickerInput) {
  const dateInputRef = useRef<HTMLInputElement>(null);
  const fpRef = useRef<flatpickr.Instance | null>(null);
  const onChangeRef = useRef(onChange);
  onChangeRef.current = onChange;

  useEffect(() => {
    if (!dateInputRef.current) return;

    fpRef.current = flatpickr(dateInputRef.current, {
      mode: "single",
      // keep flatpickr UI on mobile — otherwise it injects a second native
      // type="date" input next to ours (the mm/dd/yyyy box)
      disableMobile: true,
      dateFormat: "Y-m-d",
      defaultDate: value || undefined,
      minDate: minDate || undefined,
      maxDate: maxDate || undefined,
      onChange: (_dates, dateStr) => onChangeRef.current?.(dateStr),
    });

    return () => {
      fpRef.current?.destroy();
      fpRef.current = null;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // keep the picker in sync when the parent changes value
  useEffect(() => {
    fpRef.current?.setDate(value || "", false);
  }, [value]);

  // react to min/max changes
  useEffect(() => {
    fpRef.current?.set("minDate", minDate || undefined);
    fpRef.current?.set("maxDate", maxDate || undefined);
  }, [minDate, maxDate]);

  return (
    <Field>
      <div className="relative">
        <Input
          ref={dateInputRef}
          type="text"
          placeholder={placeholder}
          className="pe-10"
        />
        <span className="pointer-events-none absolute inset-e-3.5 top-1/2 -translate-y-1/2 text-gray-500 dark:text-gray-400">
          <CalendarIcon className="size-5" />
        </span>
      </div>
    </Field>
  );
}

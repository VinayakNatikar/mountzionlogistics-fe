import { useState, type FormEvent, type ChangeEvent } from "react";
import { CheckCircle2, Send } from "lucide-react";

interface QuoteFormProps {
  title?: string;
  description?: string;
}

interface FormData {
  name: string;
  company: string;
  email: string;
  phone: string;
  service: string;
  message: string;
}

const initialForm: FormData = {
  name: "",
  company: "",
  email: "",
  phone: "",
  service: "",
  message: "",
};

const inputClass =
  "w-full rounded-md border border-gray-200 bg-[#FAFAFA] px-4 py-3 text-sm text-[#222222] outline-none transition placeholder:text-gray-400 focus:border-[#C8102E]/60 focus:bg-white focus:ring-2 focus:ring-[#C8102E]/10";

const labelClass = "mb-2 block text-xs font-semibold text-gray-700";

export default function QuoteForm({
  title = "Request a Logistics Quote",
  description = "Share your requirements and our team will get in touch with you.",
}: QuoteFormProps) {
  const [form, setForm] = useState<FormData>(initialForm);
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (
    event: ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >,
  ) => {
    const { name, value } = event.target;

    setForm((previous) => ({
      ...previous,
      [name]: value,
    }));
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const subject = encodeURIComponent(
      `Logistics Quote Request - ${form.name}`,
    );

    const body = encodeURIComponent(
      `Name: ${form.name}\n` +
        `Company: ${form.company}\n` +
        `Email: ${form.email}\n` +
        `Phone: ${form.phone}\n` +
        `Service: ${form.service}\n\n` +
        `Message:\n${form.message}`,
    );

    window.location.href = `mailto:info@mountzionlogistics.com?subject=${subject}&body=${body}`;

    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div className="rounded-lg border border-gray-200 bg-white p-8 text-center">
        <CheckCircle2 className="mx-auto mb-4 text-green-600" size={40} />

        <h3 className="text-xl font-bold text-[#222222]">
          Your email draft is ready
        </h3>

        <p className="mt-2 text-sm leading-6 text-gray-500">
          Your email application should open with your quote request. Please
          send the email to complete your enquiry.
        </p>

        <button
          type="button"
          onClick={() => {
            setForm(initialForm);
            setSubmitted(false);
          }}
          className="mt-5 text-sm font-semibold text-[#C8102E] transition hover:underline"
        >
          Submit another request
        </button>
      </div>
    );
  }

  return (
    <div className="rounded-lg border border-gray-200 bg-white p-5 sm:p-7 lg:p-8">
      {/* Form Heading */}
      <div className="mb-7">
        <p className="mb-2 text-xs font-bold uppercase tracking-wider text-[#C8102E]">
          Get In Touch
        </p>

        <h2 className="text-2xl font-bold tracking-tight text-[#222222] sm:text-3xl">
          {title}
        </h2>

        <p className="mt-2 text-sm leading-6 text-gray-500">{description}</p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-5">
        {/* Personal Details */}
        <div className="grid gap-5 sm:grid-cols-2">
          <div>
            <label htmlFor="quote-name" className={labelClass}>
              Full Name <span className="text-[#C8102E]">*</span>
            </label>

            <input
              id="quote-name"
              required
              name="name"
              value={form.name}
              onChange={handleChange}
              placeholder="Enter your name"
              autoComplete="name"
              className={inputClass}
            />
          </div>

          <div>
            <label htmlFor="quote-company" className={labelClass}>
              Company Name
            </label>

            <input
              id="quote-company"
              name="company"
              value={form.company}
              onChange={handleChange}
              placeholder="Enter company name"
              autoComplete="organization"
              className={inputClass}
            />
          </div>

          <div>
            <label htmlFor="quote-email" className={labelClass}>
              Email Address <span className="text-[#C8102E]">*</span>
            </label>

            <input
              id="quote-email"
              required
              type="email"
              name="email"
              value={form.email}
              onChange={handleChange}
              placeholder="you@company.com"
              autoComplete="email"
              className={inputClass}
            />
          </div>

          <div>
            <label htmlFor="quote-phone" className={labelClass}>
              Phone Number <span className="text-[#C8102E]">*</span>
            </label>

            <input
              id="quote-phone"
              required
              type="tel"
              name="phone"
              value={form.phone}
              onChange={handleChange}
              placeholder="Enter phone number"
              autoComplete="tel"
              className={inputClass}
            />
          </div>
        </div>

        {/* Service */}
        <div>
          <label htmlFor="quote-service" className={labelClass}>
            Service Required <span className="text-[#C8102E]">*</span>
          </label>

          <select
            id="quote-service"
            required
            name="service"
            value={form.service}
            onChange={handleChange}
            className={`${inputClass} cursor-pointer`}
          >
            <option value="">Select a service</option>
            <option value="International Freight Forwarding">
              International Freight Forwarding
            </option>
            <option value="Sea Freight">Sea Freight</option>
            <option value="Air Freight">Air Freight</option>
            <option value="Import & Export">Import & Export</option>
            <option value="Customs Clearance">Customs Clearance</option>
            <option value="Supply Chain Management">
              Supply Chain Management
            </option>
            <option value="Transportation">Transportation</option>
            <option value="Warehousing">Warehousing</option>
            <option value="Other">Other</option>
          </select>
        </div>

        {/* Requirements */}
        <div>
          <label htmlFor="quote-message" className={labelClass}>
            Your Requirements <span className="text-[#C8102E]">*</span>
          </label>

          <textarea
            id="quote-message"
            required
            rows={5}
            name="message"
            value={form.message}
            onChange={handleChange}
            placeholder="Tell us about your shipment, origin, destination and logistics requirements..."
            className={`${inputClass} resize-none`}
          />
        </div>

        {/* Submit */}
        <button
          type="submit"
          className="inline-flex w-full items-center justify-center gap-3 rounded-md bg-[#C8102E] px-7 py-3.5 text-sm font-semibold text-white transition hover:bg-[#A50D25] sm:w-auto"
        >
          Send Quote Request
          <Send size={16} />
        </button>

        <p className="text-xs text-gray-400">
          * Required fields. Your enquiry will be prepared in your email
          application.
        </p>
      </form>
    </div>
  );
}

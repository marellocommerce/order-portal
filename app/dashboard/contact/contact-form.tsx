'use client';

import { FormEvent, useRef } from 'react';
import { TicketCategory } from 'lib/marello/types';
import { createTicket } from 'lib/marello';
import { useRouter, useSearchParams } from 'next/navigation';

export default async function ContactForm({
  ticketCategories
}: {
  ticketCategories: TicketCategory[];
}) {
  const searchParams = useSearchParams();
  const success = searchParams.get('success');
  const error = searchParams.get('error');
  const router = useRouter();
  const formRef = useRef<HTMLFormElement>(null);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);

    const customerData = {
      namePrefix: formData.get('namePrefix') as string,
      firstName: formData.get('firstName') as string,
      middleName: formData.get('middleName') as string,
      lastName: formData.get('lastName') as string,
      nameSuffix: formData.get('nameSuffix') as string,
      email: formData.get('email') as string,
      phone: formData.get('phone') as string,
      subject: formData.get('subject') as string,
      description: formData.get('description') as string
    };

    const relationshipData = {
      ticketStatus: formData.get('ticketStatus') as string,
      ticketSource: formData.get('ticketSource') as string,
      ticketPriority: formData.get('ticketPriority') as string,
      category: formData.get('category') as string
    };

    const ticketResponse = await createTicket({ customerData, relationshipData });

    if (ticketResponse) {
      if (formRef.current) {
        formRef.current.reset();
      }

      router.push('/dashboard/contact?success=true');
    } else {
      router.push('/dashboard/contact?error=true');
    }
  }

  return (
    <>
      <div className="my-4 h-8">
        {success && (
          <p className="rounded-lg bg-emerald-500 px-4 py-1 text-white">
            Contact form submitted successfully! We will contact you as soon as possible.
          </p>
        )}
        {error && (
          <p className="rounded-lg bg-red-500 px-4 py-1 text-white">
            Something went wrong. Please try again.
          </p>
        )}
      </div>
      <form className="grid grid-cols-2 gap-x-16" ref={formRef} onSubmit={handleSubmit}>
        <input type="hidden" name="ticketStatus" value="open" />
        <input type="hidden" name="ticketSource" value="web" />
        <input type="hidden" name="ticketPriority" value="normal" />
        <div>
          <h2 className="mb-8 text-2xl font-medium">Your details</h2>
          <div className="flex flex-col gap-y-4">
            <div className="grid grid-cols-[166px_1fr] gap-x-6 text-end">
              <label className="leading-8" htmlFor="namePrefix">
                Name Prefix
              </label>
              <input className="" type="text" name="namePrefix" id="namePrefix" />
            </div>
            <div className="grid grid-cols-[166px_1fr] gap-x-6 text-end">
              <label className="relative leading-8" htmlFor="firstName">
                First Name
                <em aria-hidden="true" className="absolute left-full ml-1 not-italic text-red-800">
                  *
                </em>
              </label>
              <input className="" type="text" name="firstName" id="firstName" required />
            </div>
            <div className="grid grid-cols-[166px_1fr] gap-x-6 text-end">
              <label className="leading-8" htmlFor="middleName">
                Middle Name
              </label>
              <input className="" type="text" name="middleName" id="middleName" />
            </div>
            <div className="grid grid-cols-[166px_1fr] gap-x-6 text-end">
              <label className="relative leading-8" htmlFor="lastName">
                Last Name
                <em aria-hidden="true" className="absolute left-full ml-1 not-italic text-red-800">
                  *
                </em>
              </label>
              <input className="" type="text" name="lastName" id="lastName" required />
            </div>
            <div className="grid grid-cols-[166px_1fr] gap-x-6 text-end">
              <label className="leading-8" htmlFor="nameSuffix">
                Name Suffix
              </label>
              <input className="" type="text" name="nameSuffix" id="nameSuffix" />
            </div>
            <div className="grid grid-cols-[166px_1fr] gap-x-6 text-end">
              <label className="relative leading-8" htmlFor="email">
                Email
                <em aria-hidden="true" className="absolute left-full ml-1 not-italic text-red-800">
                  *
                </em>
              </label>
              <input className="" type="email" name="email" id="email" required />
            </div>
            <div className="grid grid-cols-[166px_1fr] gap-x-6 text-end">
              <label className="leading-8" htmlFor="phone">
                Phone
              </label>
              <input className="" type="text" name="phone" id="phone" />
            </div>
          </div>
        </div>
        <div>
          <h2 className="mb-8 text-2xl font-medium">Message</h2>
          <div className="flex flex-col gap-y-4">
            <div className="grid grid-cols-[166px_1fr] gap-x-6 text-end">
              <label className="relative leading-8" htmlFor="category">
                Category
                <em aria-hidden="true" className="absolute left-full ml-1 not-italic text-red-800">
                  *
                </em>
              </label>
              <select name="category" id="category">
                {ticketCategories.map((category) => (
                  <option key={category.id} value={category.id}>
                    {category?.attributes?.name}
                  </option>
                ))}
              </select>
            </div>
            <div className="grid grid-cols-[166px_1fr] gap-x-6 text-end">
              <label className="relative leading-8" htmlFor="subject">
                Subject
                <em aria-hidden="true" className="absolute left-full ml-1 not-italic text-red-800">
                  *
                </em>
              </label>
              <input className="" type="text" name="subject" id="subject" required />
            </div>
            <div className="grid grid-cols-[166px_1fr] gap-x-6 text-end">
              <label className="relative leading-8" htmlFor="description">
                Message
                <em aria-hidden="true" className="absolute left-full ml-1 not-italic text-red-800">
                  *
                </em>
              </label>
              <textarea className="" name="description" id="description" required />
            </div>
          </div>
        </div>
        <div className="col-span-full flex justify-end">
          <button className="btn btn-primary h-12 min-w-[160px]" type="submit">
            Submit
          </button>
        </div>
      </form>
    </>
  );
}

'use client';

import { FormEvent, useRef } from 'react';
import { TicketCategory } from 'lib/marello/types';
import { createTicket } from 'lib/marello';
import { useRouter, useSearchParams } from 'next/navigation';
import toast from 'react-hot-toast';

export default function ContactForm({ ticketCategories }: { ticketCategories: TicketCategory[] }) {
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
      toast.success('Your request has been submitted successfully. We will get back to you soon.');
    } else {
      toast.error('There was an error submitting your request. Please try again later.');
    }
  }

  return (
    <>
      <form
        className="grid gap-y-4 md:px-4 md:py-8 lg:grid-cols-2"
        ref={formRef}
        onSubmit={handleSubmit}
      >
        <input type="hidden" name="ticketStatus" value="open" />
        <input type="hidden" name="ticketSource" value="web" />
        <input type="hidden" name="ticketPriority" value="normal" />
        <div className="border-l-slate-700 lg:mr-8 lg:border-r lg:pr-8">
          <h2 className="mb-8 text-2xl font-thin uppercase">Your details</h2>
          <div className="flex flex-col gap-y-4">
            <div className="grid grid-cols-[142px_1fr] gap-x-2 text-end md:grid-cols-[142px_290px]">
              <label className="mr-3 leading-8" htmlFor="namePrefix">
                Name Prefix
              </label>
              <input className="" type="text" name="namePrefix" id="namePrefix" />
            </div>
            <div className="grid grid-cols-[142px_1fr] gap-x-2 text-end md:grid-cols-[142px_290px]">
              <label className="relative mr-3 leading-8" htmlFor="firstName">
                First Name
                <em aria-hidden="true" className="absolute left-full ml-1 not-italic text-red-800">
                  *
                </em>
              </label>
              <input className="" type="text" name="firstName" id="firstName" required />
            </div>
            <div className="grid grid-cols-[142px_1fr] gap-x-2 text-end md:grid-cols-[142px_290px]">
              <label className="mr-3 leading-8" htmlFor="middleName">
                Middle Name
              </label>
              <input className="" type="text" name="middleName" id="middleName" />
            </div>
            <div className="grid grid-cols-[142px_1fr] gap-x-2 text-end md:grid-cols-[142px_290px]">
              <label className="relative mr-3 leading-8" htmlFor="lastName">
                Last Name
                <em aria-hidden="true" className="absolute left-full ml-1 not-italic text-red-800">
                  *
                </em>
              </label>
              <input className="" type="text" name="lastName" id="lastName" required />
            </div>
            <div className="grid grid-cols-[142px_1fr] gap-x-2 text-end md:grid-cols-[142px_290px]">
              <label className="mr-3 leading-8" htmlFor="nameSuffix">
                Name Suffix
              </label>
              <input className="" type="text" name="nameSuffix" id="nameSuffix" />
            </div>
            <div className="grid grid-cols-[142px_1fr] gap-x-2 text-end md:grid-cols-[142px_290px]">
              <label className="relative mr-3 leading-8" htmlFor="email">
                Email
                <em aria-hidden="true" className="absolute left-full ml-1 not-italic text-red-800">
                  *
                </em>
              </label>
              <input className="" type="email" name="email" id="email" required />
            </div>
            <div className="grid grid-cols-[142px_1fr] gap-x-2 text-end md:grid-cols-[142px_290px]">
              <label className="mr-3 leading-8" htmlFor="phone">
                Phone
              </label>
              <input className="" type="text" name="phone" id="phone" />
            </div>
          </div>
        </div>
        <div>
          <h2 className="mb-8 text-2xl font-thin uppercase">Message</h2>
          <div className="flex flex-col gap-y-4">
            <div className="grid grid-cols-[142px_1fr] gap-x-2 text-end md:grid-cols-[142px_290px]">
              <label className="relative mr-3 leading-8" htmlFor="category">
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
            <div className="grid grid-cols-[142px_1fr] gap-x-2 text-end md:grid-cols-[142px_290px]">
              <label className="relative mr-3 leading-8" htmlFor="subject">
                Subject
                <em aria-hidden="true" className="absolute left-full ml-1 not-italic text-red-800">
                  *
                </em>
              </label>
              <input className="" type="text" name="subject" id="subject" required />
            </div>
            <div className="grid grid-cols-[142px_1fr] gap-x-2 text-end md:grid-cols-[142px_290px]">
              <label className="relative mr-3 leading-8" htmlFor="description">
                Message
                <em aria-hidden="true" className="absolute left-full ml-1 not-italic text-red-800">
                  *
                </em>
              </label>
              <textarea className="" name="description" id="description" required />
            </div>
          </div>
          <div className="col-span-full mt-8 flex justify-end">
            <button className="btn btn-primary h-12 min-w-[224px]" type="submit">
              Submit
            </button>
          </div>
        </div>
      </form>
    </>
  );
}

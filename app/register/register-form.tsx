'use client';

import { FormEvent, useRef } from 'react';
import { createTicket } from 'lib/marello';
import toast from 'react-hot-toast';

export default function RegisterForm() {
  const formRef = useRef<HTMLFormElement>(null);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);

    const customerData = {
      company: formData.get('company') as string,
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
        className="grid gap-y-6 py-4 md:px-4 md:py-8 xl:grid-cols-2"
        ref={formRef}
        onSubmit={handleSubmit}
      >
        <input type="hidden" name="ticketStatus" value="open" />
        <input type="hidden" name="ticketSource" value="web" />
        <input type="hidden" name="ticketPriority" value="normal" />
        <input type="hidden" name="category" id="category" value="5" />
        <input type="hidden" name="subject" id="subject" value="New Customer Request" />
        <div className="border-l-slate-700 xl:mr-8 xl:border-r xl:pr-8">
          <h2 className="mb-4 text-2xl uppercase md:mb-8">Your details</h2>
          <div className="flex flex-col gap-y-2 md:gap-y-4">
            <div className="flex flex-col items-start gap-x-2 text-start md:grid md:grid-cols-[142px_290px] md:text-end">
              <label className="relative mr-3 leading-8" htmlFor="company">
                Company
                <em aria-hidden="true" className="absolute left-full ml-1 not-italic text-red-800">
                  *
                </em>
              </label>
              <input className="" type="text" name="company" id="company" required />
            </div>
            <div className="flex flex-col items-start gap-x-2 text-start md:grid md:grid-cols-[142px_290px] md:text-end">
              <label className="mr-3 leading-8" htmlFor="namePrefix">
                Name Prefix
              </label>
              <input className="" type="text" name="namePrefix" id="namePrefix" />
            </div>
            <div className="flex flex-col items-start gap-x-2 text-start md:grid md:grid-cols-[142px_290px] md:text-end">
              <label className="relative mr-3 leading-8" htmlFor="firstName">
                First Name
                <em aria-hidden="true" className="absolute left-full ml-1 not-italic text-red-800">
                  *
                </em>
              </label>
              <input className="" type="text" name="firstName" id="firstName" required />
            </div>
            <div className="flex flex-col items-start gap-x-2 text-start md:grid md:grid-cols-[142px_290px] md:text-end">
              <label className="mr-3 leading-8" htmlFor="middleName">
                Middle Name
              </label>
              <input className="" type="text" name="middleName" id="middleName" />
            </div>
            <div className="flex flex-col items-start gap-x-2 text-start md:grid md:grid-cols-[142px_290px] md:text-end">
              <label className="relative mr-3 leading-8" htmlFor="lastName">
                Last Name
                <em aria-hidden="true" className="absolute left-full ml-1 not-italic text-red-800">
                  *
                </em>
              </label>
              <input className="" type="text" name="lastName" id="lastName" required />
            </div>
            <div className="flex flex-col items-start gap-x-2 text-start md:grid md:grid-cols-[142px_290px] md:text-end">
              <label className="mr-3 leading-8" htmlFor="nameSuffix">
                Name Suffix
              </label>
              <input className="" type="text" name="nameSuffix" id="nameSuffix" />
            </div>
            <div className="flex flex-col items-start gap-x-2 text-start md:grid md:grid-cols-[142px_290px] md:text-end">
              <label className="relative mr-3 leading-8" htmlFor="email">
                Email
                <em aria-hidden="true" className="absolute left-full ml-1 not-italic text-red-800">
                  *
                </em>
              </label>
              <input className="" type="email" name="email" id="email" required />
            </div>
            <div className="flex flex-col items-start gap-x-2 text-start md:grid md:grid-cols-[142px_290px] md:text-end">
              <label className="mr-3 leading-8" htmlFor="phone">
                Phone
              </label>
              <input className="" type="text" name="phone" id="phone" />
            </div>
          </div>
        </div>
        <div>
          <h2 className="mb-4 text-2xl uppercase md:mb-8">Company details</h2>
          <div className="flex flex-col gap-y-2 md:gap-y-4">
            <div className="flex flex-col items-start gap-x-2 text-start md:grid md:grid-cols-[142px_290px] md:text-end">
              <label className="relative mr-3 leading-8" htmlFor="description">
                Details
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

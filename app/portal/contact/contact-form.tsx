'use client';

import { FormEvent, useRef } from 'react';
import { TicketCategory } from 'lib/marello/types';
import { createTicket } from 'lib/marello';
import { useRouter, useSearchParams } from 'next/navigation';
import toast from 'react-hot-toast';
import { useIntl } from 'react-intl';

export default function ContactForm({ ticketCategories }: { ticketCategories: TicketCategory[] }) {
  const formRef = useRef<HTMLFormElement>(null);
  const intl = useIntl();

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
          <h2 className="mb-8 text-2xl uppercase">
            {intl.formatMessage({
              id: 'details.title',
              defaultMessage: 'Your details'
            })}
          </h2>
          <div className="flex flex-col gap-y-4">
            <div className="grid grid-cols-[142px_1fr] gap-x-2 text-end md:grid-cols-[142px_290px]">
              <label className="mr-3 leading-8" htmlFor="namePrefix">
                {intl.formatMessage({
                  id: 'namePrefix.label',
                  defaultMessage: 'Name Prefix'
                })}
              </label>
              <input
                type="text"
                name="namePrefix"
                id="namePrefix"
                placeholder={intl.formatMessage({
                  id: 'namePrefix.placeholder',
                  defaultMessage: 'Enter your name prefix'
                })}
              />
            </div>
            <div className="grid grid-cols-[142px_1fr] gap-x-2 text-end md:grid-cols-[142px_290px]">
              <label className="relative mr-3 leading-8" htmlFor="firstName">
                {intl.formatMessage({
                  id: 'firstName.label',
                  defaultMessage: 'First Name'
                })}
                <em aria-hidden="true" className="absolute left-full ml-1 not-italic text-red-800">
                  *
                </em>
              </label>
              <input
                type="text"
                name="firstName"
                id="firstName"
                placeholder={intl.formatMessage({
                  id: 'firstName.placeholder',
                  defaultMessage: 'Enter your first name'
                })}
                required
              />
            </div>
            <div className="grid grid-cols-[142px_1fr] gap-x-2 text-end md:grid-cols-[142px_290px]">
              <label className="mr-3 leading-8" htmlFor="middleName">
                {intl.formatMessage({
                  id: 'middleName.label',
                  defaultMessage: 'Middle Name'
                })}
              </label>
              <input
                type="text"
                name="middleName"
                id="middleName"
                placeholder={intl.formatMessage({
                  id: 'middleName.placeholder',
                  defaultMessage: 'Enter your middle name'
                })}
              />
            </div>
            <div className="grid grid-cols-[142px_1fr] gap-x-2 text-end md:grid-cols-[142px_290px]">
              <label className="relative mr-3 leading-8" htmlFor="lastName">
                {intl.formatMessage({
                  id: 'lastName.label',
                  defaultMessage: 'Last Name'
                })}
                <em aria-hidden="true" className="absolute left-full ml-1 not-italic text-red-800">
                  *
                </em>
              </label>
              <input
                type="text"
                name="lastName"
                id="lastName"
                placeholder={intl.formatMessage({
                  id: 'lastName.placeholder',
                  defaultMessage: 'Enter your last name'
                })}
                required
              />
            </div>
            <div className="grid grid-cols-[142px_1fr] gap-x-2 text-end md:grid-cols-[142px_290px]">
              <label className="mr-3 leading-8" htmlFor="nameSuffix">
                {intl.formatMessage({
                  id: 'nameSuffix.label',
                  defaultMessage: 'Name Suffix'
                })}
              </label>
              <input
                type="text"
                name="nameSuffix"
                id="nameSuffix"
                placeholder={intl.formatMessage({
                  id: 'nameSuffix.placeholder',
                  defaultMessage: 'Enter your name suffix'
                })}
              />
            </div>
            <div className="grid grid-cols-[142px_1fr] gap-x-2 text-end md:grid-cols-[142px_290px]">
              <label className="relative mr-3 leading-8" htmlFor="email">
                {intl.formatMessage({
                  id: 'email.label',
                  defaultMessage: 'Email'
                })}
                <em aria-hidden="true" className="absolute left-full ml-1 not-italic text-red-800">
                  *
                </em>
              </label>
              <input
                type="email"
                name="email"
                id="email"
                placeholder={intl.formatMessage({
                  id: 'email.placeholder',
                  defaultMessage: 'Enter your email'
                })}
                required
              />
            </div>
            <div className="grid grid-cols-[142px_1fr] gap-x-2 text-end md:grid-cols-[142px_290px]">
              <label className="mr-3 leading-8" htmlFor="phone">
                {intl.formatMessage({
                  id: 'phone.label',
                  defaultMessage: 'Phone'
                })}
              </label>
              <input
                type="text"
                name="phone"
                id="phone"
                placeholder={intl.formatMessage({
                  id: 'phone.placeholder',
                  defaultMessage: 'Enter your phone number'
                })}
              />
            </div>
          </div>
        </div>
        <div>
          <h2 className="mb-8 text-2xl uppercase">
            {intl.formatMessage({
              id: 'message.title',
              defaultMessage: 'Message'
            })}
          </h2>
          <div className="flex flex-col gap-y-4">
            <div className="grid grid-cols-[142px_1fr] gap-x-2 text-end md:grid-cols-[142px_290px]">
              <label className="relative mr-3 leading-8" htmlFor="category">
                {intl.formatMessage({
                  id: 'category.label',
                  defaultMessage: 'Category'
                })}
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
                {intl.formatMessage({
                  id: 'subject.label',
                  defaultMessage: 'Subject'
                })}
                <em aria-hidden="true" className="absolute left-full ml-1 not-italic text-red-800">
                  *
                </em>
              </label>
              <input
                type="text"
                name="subject"
                id="subject"
                placeholder={intl.formatMessage({
                  id: 'subject.placeholder',
                  defaultMessage: 'Enter your subject'
                })}
                required
              />
            </div>
            <div className="grid grid-cols-[142px_1fr] gap-x-2 text-end md:grid-cols-[142px_290px]">
              <label className="relative mr-3 leading-8" htmlFor="description">
                {intl.formatMessage({
                  id: 'description.label',
                  defaultMessage: 'Message'
                })}
                <em aria-hidden="true" className="absolute left-full ml-1 not-italic text-red-800">
                  *
                </em>
              </label>
              <textarea
                name="description"
                id="description"
                placeholder={intl.formatMessage({
                  id: 'description.placeholder',
                  defaultMessage: 'Enter your message'
                })}
                required
              />
            </div>
          </div>
          <div className="col-span-full mt-8 flex justify-end">
            <button className="btn btn-primary h-12 min-w-[224px]" type="submit">
              {intl.formatMessage({
                id: 'submit.label',
                defaultMessage: 'Submit'
              })}
            </button>
          </div>
        </div>
      </form>
    </>
  );
}

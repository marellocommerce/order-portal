'use client';

import { FormEvent, useRef } from 'react';
import { TicketCategory } from 'lib/marello/types';
import { createTicket } from 'lib/marello';
import { useRouter, useSearchParams } from 'next/navigation';
import toast from 'react-hot-toast';
import { useIntl } from 'react-intl';

export default function ContactForm({
  ticketCategories,
  customerData
}: {
  ticketCategories: TicketCategory[];
  customerData: any;
}) {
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
      toast.success(
        intl.formatMessage({
          id: 'widgets.tickets.success',
          defaultMessage:
            'Your request has been submitted successfully. We will get back to you soon.'
        })
      );
    } else {
      toast.error(
        intl.formatMessage({
          id: 'widgets.tickets.error',
          defaultMessage: 'There was an error submitting your request. Please try again later.'
        })
      );
    }
  }
  const { namePrefix, firstName, middleName, lastName, nameSuffix, emailLowercase } =
    customerData || {};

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
        <input type="hidden" name="namePrefix" value={namePrefix ? namePrefix : ''} />
        <input type="hidden" name="firstName" value={firstName ? firstName : ''} />
        <input type="hidden" name="middleName" value={middleName ? middleName : ''} />
        <input type="hidden" name="lastName" value={lastName ? lastName : ''} />
        <input type="hidden" name="nameSuffix" value={nameSuffix ? nameSuffix : ''} />
        <input type="hidden" name="email" value={emailLowercase ? emailLowercase : ''} />
        <div className="border-l-slate-700 lg:mr-8 lg:border-r lg:pr-8">
          {intl.formatMessage({
            id: 'contact.explanation',
            defaultMessage:
              'Here you can create a ticket for questions you may have. Please fill out the form and we will try to get back to you as soon as possible.'
          })}
        </div>
        <div>
          <h2 className="mb-4 text-2xl uppercase md:mb-8">
            {intl.formatMessage({
              id: 'message.title',
              defaultMessage: 'Message'
            })}
          </h2>
          <div className="flex flex-col gap-y-2 md:gap-y-4">
            <div className="flex flex-col items-start gap-x-2 text-start md:grid md:grid-cols-[142px_290px] md:text-end">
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
            <div className="flex flex-col items-start gap-x-2 text-start md:grid md:grid-cols-[142px_290px] md:text-end">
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
            <div className="flex flex-col items-start gap-x-2 text-start md:grid md:grid-cols-[142px_290px] md:text-end">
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

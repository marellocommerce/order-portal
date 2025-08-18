'use client';

import { FormEvent, useRef, useState, Fragment } from 'react';
import { createTicket } from 'lib/marello';
import toast from 'react-hot-toast';
import { useIntl } from 'react-intl';
import { Dialog, Transition } from '@headlessui/react';
import { XIcon } from 'lucide-react';

export default function CreateTicket({
  orderNumber,
  customerData
}: {
  orderNumber: string;
  customerData: any;
}) {
  const formRef = useRef<HTMLFormElement>(null);
  const intl = useIntl();
  const [open, setOpen] = useState(false);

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
      subject: `#${orderNumber} - ${formData.get('subject')}` as string,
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
      setOpen(false);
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
      <div className="flex items-center justify-end gap-x-4">
        <button
          type="button"
          onClick={() => setOpen(true)}
          className="w-full shrink-0 rounded-lg border border-gray-900 px-4 py-2 text-center font-medium leading-none hover:bg-gray-900 hover:text-white"
        >
          {intl.formatMessage({
            id: 'customer.order.createTicket.button.label',
            defaultMessage: 'Create Order Ticket'
          })}
        </button>
      </div>
      <Transition show={open}>
        <Dialog onClose={() => setOpen(false)} className="relative z-50">
          <Transition.Child
            as={Fragment}
            enter="transition-all ease-in-out duration-300"
            enterFrom="opacity-0 backdrop-blur-none"
            enterTo="opacity-100 backdrop-blur-[.5px]"
            leave="transition-all ease-in-out duration-200"
            leaveFrom="opacity-100 backdrop-blur-[.5px]"
            leaveTo="opacity-0 backdrop-blur-none"
          >
            <div className="fixed inset-0 bg-black/30" aria-hidden="true" />
          </Transition.Child>
          <Transition.Child
            as={Fragment}
            enter="transition-all ease-in-out duration-300"
            enterFrom="translate-x-full"
            enterTo="translate-x-0"
            leave="transition-all ease-in-out duration-200"
            leaveFrom="translate-x-0"
            leaveTo="translate-x-full"
          >
            <Dialog.Panel className="fixed bottom-0 right-0 top-0 flex h-full w-full flex-col gap-y-4 overflow-y-auto border-l border-neutral-200 bg-white p-6 text-black backdrop-blur-xl md:w-[600px] md:p-16">
              <h1 className="border-b border-slate-500 pb-8 text-2xl font-semibold md:text-4xl">
                {intl.formatMessage({
                  id: 'customer.order.createTicket.modal.title',
                  defaultMessage: 'Order Ticket'
                })}
              </h1>
              <button
                type="button"
                className="absolute right-6 top-6"
                aria-label="Close register form"
                onClick={() => setOpen(false)}
              >
                <XIcon className="h-6 w-6" />
              </button>
              <p>
                {intl.formatMessage({
                  id: 'customer.order.createTicket.modal.description',
                  defaultMessage:
                    'Please fill out the form below to create a ticket for your order. We will get back to you as soon as possible.'
                })}
              </p>
              <form className="flex flex-col gap-y-6" ref={formRef} onSubmit={handleSubmit}>
                <input type="hidden" name="ticketStatus" value="open" />
                <input type="hidden" name="ticketSource" value="web" />
                <input type="hidden" name="ticketPriority" value="normal" />
                <input type="hidden" name="namePrefix" value={namePrefix ? namePrefix : ''} />
                <input type="hidden" name="firstName" value={firstName ? firstName : ''} />
                <input type="hidden" name="middleName" value={middleName ? middleName : ''} />
                <input type="hidden" name="lastName" value={lastName ? lastName : ''} />
                <input type="hidden" name="nameSuffix" value={nameSuffix ? nameSuffix : ''} />
                <input type="hidden" name="email" value={emailLowercase ? emailLowercase : ''} />
                <input type="hidden" name="category" id="category" value="1" />
                <div className="flex flex-col gap-y-2 md:gap-y-4">
                  <div className="flex flex-col items-start gap-x-2 text-start md:grid md:grid-cols-[142px_1fr] md:text-end">
                    <label className="relative mr-3 leading-8" htmlFor="subject">
                      {intl.formatMessage({
                        id: 'subject.label',
                        defaultMessage: 'Subject'
                      })}
                      <em
                        aria-hidden="true"
                        className="absolute left-full ml-1 not-italic text-red-800"
                      >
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
                  <div className="flex flex-col items-start gap-x-2 text-start md:grid md:grid-cols-[142px_1fr] md:text-end">
                    <label className="relative mr-3 leading-8" htmlFor="description">
                      {intl.formatMessage({
                        id: 'description.label',
                        defaultMessage: 'Message'
                      })}
                      <em
                        aria-hidden="true"
                        className="absolute left-full ml-1 not-italic text-red-800"
                      >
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
                  <div className="col-span-full flex justify-end">
                    <button className="btn btn-primary h-12 min-w-[224px]" type="submit">
                      {intl.formatMessage({
                        id: 'submit.label',
                        defaultMessage: 'Submit'
                      })}
                    </button>
                  </div>
                </div>
              </form>
            </Dialog.Panel>
          </Transition.Child>
        </Dialog>
      </Transition>
    </>
  );
}

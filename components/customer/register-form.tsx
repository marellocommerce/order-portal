'use client';

import { FormEvent, useRef, useState, Fragment } from 'react';
import { createTicket } from 'lib/marello';
import toast from 'react-hot-toast';
import { useIntl } from 'react-intl';
import { Dialog, Transition } from '@headlessui/react';
import { XIcon } from 'lucide-react';

export default function RegisterForm() {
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

  return (
    <>
      <div className="flex items-center justify-end gap-x-4">
        <span>
          {intl.formatMessage({
            id: 'login.register.text',
            defaultMessage: "Don't have an account?"
          })}
        </span>
        <button
          type="button"
          onClick={() => setOpen(true)}
          className="w-full max-w-[160px] rounded-lg border border-gray-900 px-4 py-2 text-center font-medium leading-none hover:bg-gray-900 hover:text-white"
        >
          {intl.formatMessage({
            id: 'login.register.button',
            defaultMessage: 'Register'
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
                  id: 'login.register.modal.title',
                  defaultMessage: 'Register as a new customer'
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
                  id: 'login.register.modal.description',
                  defaultMessage:
                    'To better understand your company’s needs and determine how we can support your business, please provide a brief overview of your organization.'
                })}
              </p>
              <form className="flex flex-col gap-y-6" ref={formRef} onSubmit={handleSubmit}>
                <input type="hidden" name="ticketStatus" value="open" />
                <input type="hidden" name="ticketSource" value="web" />
                <input type="hidden" name="ticketPriority" value="normal" />
                <input type="hidden" name="category" id="category" value="5" />
                <input type="hidden" name="subject" id="subject" value="New Customer Request" />
                <div className="border-l-slate-700">
                  <h2 className="mb-4 text-xl font-semibold uppercase md:text-2xl">
                    {intl.formatMessage({
                      id: 'details.title',
                      defaultMessage: 'Your details'
                    })}
                  </h2>
                  <div className="flex flex-col gap-y-2 md:gap-y-4">
                    <div className="flex flex-col items-start gap-x-2 text-start md:grid md:grid-cols-[142px_1fr] md:text-end">
                      <label className="relative mr-3 leading-8" htmlFor="company">
                        {intl.formatMessage({
                          id: 'company.label',
                          defaultMessage: 'Company'
                        })}
                        <em
                          aria-hidden="true"
                          className="absolute left-full ml-1 not-italic text-red-800"
                        >
                          *
                        </em>
                      </label>
                      <input
                        className=""
                        type="text"
                        name="company"
                        id="company"
                        required
                        placeholder={intl.formatMessage({
                          id: 'company.placeholder',
                          defaultMessage: 'Enter your company name'
                        })}
                      />
                    </div>
                    {/* <div className="flex flex-col items-start gap-x-2 text-start md:grid md:grid-cols-[142px_1fr] md:text-end">
                      <label className="mr-3 leading-8" htmlFor="namePrefix">
                        {intl.formatMessage({
                          id: 'namePrefix.label',
                          defaultMessage: 'Name Prefix'
                        })}
                      </label>
                      <input 
                        className="" 
                        type="text" 
                        name="namePrefix" 
                        id="namePrefix" 
                        placeholder={intl.formatMessage({
                          id: 'customer.namePrefix.placeholder',
                          defaultMessage: 'Enter name prefix'
                        })}
                      />
                    </div> */}
                    <div className="flex flex-col items-start gap-x-2 text-start md:grid md:grid-cols-[142px_1fr] md:text-end">
                      <label className="relative mr-3 leading-8" htmlFor="firstName">
                        {intl.formatMessage({
                          id: 'firstName.label',
                          defaultMessage: 'First Name'
                        })}
                        <em
                          aria-hidden="true"
                          className="absolute left-full ml-1 not-italic text-red-800"
                        >
                          *
                        </em>
                      </label>
                      <input
                        className=""
                        type="text"
                        name="firstName"
                        id="firstName"
                        required
                        placeholder={intl.formatMessage({
                          id: 'firstName.placeholder',
                          defaultMessage: 'Enter your first name'
                        })}
                      />
                    </div>
                    {/* <div className="flex flex-col items-start gap-x-2 text-start md:grid md:grid-cols-[142px_1fr] md:text-end">
                      <label className="mr-3 leading-8" htmlFor="middleName">
                        {intl.formatMessage({
                          id: 'middleName.label',
                          defaultMessage: 'Middle Name'
                        })}
                      </label>
                      <input 
                        className="" 
                        type="text" 
                        name="middleName" 
                        id="middleName" 
                        placeholder={intl.formatMessage({
                          id: 'middleName.placeholder',
                          defaultMessage: 'Enter middle name'
                        })}
                      />
                    </div> */}
                    <div className="flex flex-col items-start gap-x-2 text-start md:grid md:grid-cols-[142px_1fr] md:text-end">
                      <label className="relative mr-3 leading-8" htmlFor="lastName">
                        {intl.formatMessage({
                          id: 'lastName.label',
                          defaultMessage: 'Last Name'
                        })}
                        <em
                          aria-hidden="true"
                          className="absolute left-full ml-1 not-italic text-red-800"
                        >
                          *
                        </em>
                      </label>
                      <input
                        className=""
                        type="text"
                        name="lastName"
                        id="lastName"
                        required
                        placeholder={intl.formatMessage({
                          id: 'lastName.placeholder',
                          defaultMessage: 'Enter your last name'
                        })}
                      />
                    </div>
                    {/* <div className="flex flex-col items-start gap-x-2 text-start md:grid md:grid-cols-[142px_1fr] md:text-end">
                      <label className="mr-3 leading-8" htmlFor="nameSuffix">
                        {intl.formatMessage({
                          id: 'nameSuffix.label',
                          defaultMessage: 'Name Suffix'
                        })}
                      </label>
                      <input 
                        className="" 
                        type="text" 
                        name="nameSuffix" 
                        id="nameSuffix"
                        placeholder={intl.formatMessage({
                          id: 'nameSuffix.placeholder',
                          defaultMessage: 'Enter name suffix'
                        })}
                      />
                    </div> */}
                    <div className="flex flex-col items-start gap-x-2 text-start md:grid md:grid-cols-[142px_1fr] md:text-end">
                      <label className="relative mr-3 leading-8" htmlFor="email">
                        {intl.formatMessage({
                          id: 'email.label',
                          defaultMessage: 'Email'
                        })}
                        <em
                          aria-hidden="true"
                          className="absolute left-full ml-1 not-italic text-red-800"
                        >
                          *
                        </em>
                      </label>
                      <input
                        className=""
                        type="email"
                        name="email"
                        id="email"
                        required
                        placeholder={intl.formatMessage({
                          id: 'email.placeholder',
                          defaultMessage: 'Enter your email address'
                        })}
                      />
                    </div>
                    <div className="flex flex-col items-start gap-x-2 text-start md:grid md:grid-cols-[142px_1fr] md:text-end">
                      <label className="mr-3 leading-8" htmlFor="phone">
                        {intl.formatMessage({
                          id: 'phone.label',
                          defaultMessage: 'Phone'
                        })}
                      </label>
                      <input
                        className=""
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
                  <h2 className="mb-4 text-2xl font-semibold uppercase">
                    {intl.formatMessage({
                      id: 'customer.account.company.title',
                      defaultMessage: 'Company Details'
                    })}
                  </h2>
                  <div className="flex flex-col gap-y-2 md:gap-y-4">
                    <div className="flex flex-col items-start gap-x-2 text-start md:grid md:grid-cols-[142px_1fr] md:text-end">
                      <label className="relative mr-3 leading-8" htmlFor="description">
                        {intl.formatMessage({
                          id: 'details.label',
                          defaultMessage: 'Details'
                        })}
                        <em
                          aria-hidden="true"
                          className="absolute left-full ml-1 not-italic text-red-800"
                        >
                          *
                        </em>
                      </label>
                      <textarea className="" name="description" id="description" required />
                    </div>
                  </div>
                  <div className="col-span-full mt-8 flex justify-end border-t border-slate-500 pt-4">
                    <button
                      className="btn btn-primary h-12 w-full min-w-[224px] md:w-auto"
                      type="submit"
                    >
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

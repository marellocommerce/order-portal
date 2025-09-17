'use client';

import { FormEvent, useRef, useState, Fragment } from 'react';
import { createTicket } from 'lib/marello';
import toast from 'react-hot-toast';
import { useIntl } from 'react-intl';
import { Dialog, Transition } from '@headlessui/react';
import { XIcon } from 'lucide-react';

export default function ForgotPasswordForm() {
  const formRef = useRef<HTMLFormElement>(null);
  const intl = useIntl();
  const [open, setOpen] = useState(false);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);

    const customerData = {
      email: formData.get('email') as string,
      subject: formData.get('subject') as string,
      description: '-',
      firstName: '-',
      lastName: '-'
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
      <div className="mt-4 flex w-full justify-end">
        <p>
          {intl.formatMessage(
            {
              id: 'login.forgotDetails',
              defaultMessage: 'Forgot your username or password? Click <link>here</link>.'
            },
            {
              link: (chunks: React.ReactNode) => (
                <button type="button" className="underline" onClick={setOpen.bind(null, true)}>
                  {chunks}
                </button>
              )
            }
          )}
        </p>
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
                  id: 'login.forgotPassword.modal.title',
                  defaultMessage: 'Forgot Password'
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
                  id: 'login.forgotPassword.modal.description',
                  defaultMessage:
                    'Please enter your email address below, and we will send you a link to reset your password.'
                })}
              </p>
              <form className="flex flex-col gap-y-6" ref={formRef} onSubmit={handleSubmit}>
                <input type="hidden" name="ticketStatus" value="open" />
                <input type="hidden" name="ticketSource" value="web" />
                <input type="hidden" name="ticketPriority" value="normal" />
                <input type="hidden" name="category" id="category" value="4" />
                <input type="hidden" name="subject" id="subject" value="Forgot password" />
                <div>
                  <input
                    type="email"
                    name="email"
                    id="email"
                    required
                    className="shadow-xs mt-1 block w-full rounded-md border-gray-300 focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm"
                    placeholder={intl.formatMessage({
                      id: 'email.placeholder',
                      defaultMessage: 'Enter your email address'
                    })}
                  />
                </div>
                <button
                  type="submit"
                  className="btn btn-primary h-12 w-full min-w-[224px] md:w-auto"
                >
                  {intl.formatMessage({
                    id: 'login.forgotPassword.modal.submit',
                    defaultMessage: 'Send Reset Link'
                  })}
                </button>
              </form>
            </Dialog.Panel>
          </Transition.Child>
        </Dialog>
      </Transition>
    </>
  );
}

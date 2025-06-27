'use client';

import { CheckIcon } from 'lucide-react';
import clsx from 'clsx';
import { editLanguage } from 'components/customer/actions';
import { useSearchParams } from 'next/navigation';
import { useFormStatus } from 'react-dom';
import { Fragment, useEffect, useRef, useState, useActionState } from 'react';
import { Dialog, Transition } from '@headlessui/react';
import LoadingDots from 'components/loading-dots';
import toast from 'react-hot-toast';
import { useIntl } from 'react-intl';

function ConfirmButton() {
  const { pending } = useFormStatus();
  const intl = useIntl();
  return (
    <button
      type="submit"
      onClick={(e: React.FormEvent<HTMLButtonElement>) => {
        if (pending) e.preventDefault();
      }}
      aria-label="Confirm locale"
      aria-disabled={pending}
      className="btn btn-secondary"
    >
      {intl.formatMessage({ id: 'save.label', defaultMessage: 'Save' })}
    </button>
  );
}

export function LocaleSwitch({ locales, currentLocale }: { locales: any; currentLocale: string }) {
  const [state, formAction] = useActionState(editLanguage, null);
  const searchParams = useSearchParams();
  const formRef = useRef<HTMLFormElement>(null); // Create a ref for the form
  const currentLocaleId = locales.find(
    (locale: any) => locale.formattingCode === currentLocale
  )?.id;
  const [successMessage, setSuccessMessage] = useState('');

  const [currentSelectedLocale, setCurrentSelectedLocale] = useState({
    id: currentLocaleId,
    code: currentLocale
  });
  const intl = useIntl();

  useEffect(() => {
    if (state && state.success) {
      window.location.href = '/portal/customer/info?success=language-changed';
    }
  }, [state]);

  useEffect(() => {
    const success = searchParams.get('success');

    if (success === 'language-changed') {
      setSuccessMessage(
        intl.formatMessage({
          id: 'language.changed',
          defaultMessage: 'Language successfully changed'
        })
      );
      // Clean up the URL to prevent re-triggering
      const url = new URL(window.location.href);
      url.searchParams.delete('success');
      window.history.replaceState({}, '', url.toString());
    }
  }, [searchParams]);

  return (
    <>
      <form ref={formRef} action={formAction} className="flex w-full flex-col gap-y-2">
        <div className="flex items-center gap-x-2">
          <input type="hidden" name="language-code" value={currentSelectedLocale.code} />
          <select
            className="h-8 w-auto"
            name="language"
            defaultValue={currentLocaleId}
            onChange={(e) => {
              const selectedId = e.target.value;
              const selectedLocale = locales.find((locale: any) => locale.id === selectedId);
              setSuccessMessage('');
              if (selectedLocale) {
                setCurrentSelectedLocale({
                  id: selectedLocale.id,
                  code: selectedLocale.formattingCode
                });
              }
            }}
          >
            <option value="">
              {intl.formatMessage({ id: 'language.select', defaultMessage: 'Select Language' })}
            </option>
            {locales
              ? locales.map((locale: any) => (
                  <option key={locale.formattingCode} value={locale.id}>
                    {locale.name}
                  </option>
                ))
              : null}
          </select>
          {currentSelectedLocale.id !== currentLocaleId && <ConfirmButton />}
          {successMessage && (
            <div className="flex items-center text-green-600">
              <CheckIcon className="mr-1 inline" />
              {successMessage}
            </div>
          )}
        </div>
      </form>
    </>
  );
}

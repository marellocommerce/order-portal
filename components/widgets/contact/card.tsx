'use client';
import ContactForm from 'components/widgets/contact/contact-form';
import { useIntl } from 'react-intl';

const Card = ({ items, customerData }: { items: any[]; customerData: any }) => {
  const intl = useIntl();
  return (
    <div className="card flex w-full">
      <h2 className="mb-4 text-2xl uppercase">
        {intl.formatMessage({
          id: 'widgets.contact.title',
          defaultMessage: 'Contact us'
        })}
      </h2>
      <ContactForm ticketCategories={items} customerData={customerData} />
    </div>
  );
};

export default Card;

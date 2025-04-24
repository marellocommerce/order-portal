'use client';
import ContactForm from 'components/widgets/contact/contact-form';

const Card = ({ items, customerData }: { items: any[]; customerData: any }) => {
  return (
    <div className="card flex w-full">
      <h2 className="mb-4 text-2xl font-thin uppercase">Contact us</h2>
      <ContactForm ticketCategories={items} customerData={customerData} />
    </div>
  );
};

export default Card;

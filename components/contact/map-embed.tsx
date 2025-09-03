export function MapEmbed() {
  return (
    <div className="grid gap-4 md:grid-cols-2">
      <iframe
        title="New Zealand Service Area"
        className="w-full h-64 rounded-lg border"
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
        src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d6512790.374758008!2d166.25!3d-41.2!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x6d2d3ee6cfc20a71%3A0x500ef6143a2b260!2sNew%20Zealand!5e0!3m2!1sen!2snz!4v1710000000000"
      />
      <iframe
        title="Australia Service Area"
        className="w-full h-64 rounded-lg border"
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
        src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d6475615.370787456!2d129.0!3d-25.0!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2a3af77fd9c4f799%3A0x504ef17a57918e0!2sAustralia!5e0!3m2!1sen!2sau!4v1710000000001"
      />
    </div>
  )
}

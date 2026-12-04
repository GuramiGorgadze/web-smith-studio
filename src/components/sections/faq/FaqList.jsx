import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui";
import { useI18n } from "@/i18n/I18nContext";

/**
 * Radix accordion over the studio FAQ (or over `items`, if given).
 * The first question starts open so the answer area is never empty. Answers may quote prices with marks such as
 * {landingPrice}; they are filled in the currency the visitor picked.
 */
export function FaqList({ items, defaultValue }) {
  const { content, t } = useI18n();
  const list = items ?? content.faqs.items;

  return (
    <Accordion type="single" collapsible defaultValue={defaultValue ?? list[0]?.id}>
      {list.map((item) => (
        <AccordionItem key={item.id} value={item.id}>
          <AccordionTrigger>{t(item.question)}</AccordionTrigger>
          <AccordionContent>{t(item.answer)}</AccordionContent>
        </AccordionItem>
      ))}
    </Accordion>
  );
}

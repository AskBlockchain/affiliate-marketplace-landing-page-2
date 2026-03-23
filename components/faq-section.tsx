import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"

export function FAQSection() {
  const faqs = [
    {
      question: "Do I need cryptocurrency to join?",
      answer:
        "You need a Web3 wallet (like MetaMask) and a small amount of ETH/MATIC to pay for the registration transaction (~$3-5). After that, you'll earn commissions in crypto which you can hold or convert.",
    },
    {
      question: "How much does it cost to register?",
      answer:
        "Registration is free—you only pay blockchain gas fees (typically $3-5 on Polygon, $10-15 on Ethereum mainnet).",
    },
    {
      question: "What's the commission rate?",
      answer:
        "5% of every purchase made through your referral link. This rate is set in the smart contract and visible to everyone.",
    },
    {
      question: "When can I withdraw my commissions?",
      answer: "Anytime! There's no minimum balance or waiting period. Withdraw $1 or $10,000 whenever you want.",
    },
    {
      question: "Is this legal?",
      answer:
        "Yes. Affiliate marketing is legal worldwide, and cryptocurrency payments are permitted in most jurisdictions. As with any income, you're responsible for complying with your local tax laws.",
    },
    {
      question: "What if someone disputes a referral?",
      answer:
        "Impossible. All referrals are recorded immutably on the blockchain with timestamps and wallet addresses. There's nothing to dispute—the transaction history proves everything.",
    },
    {
      question: "Can I lose my commissions?",
      answer:
        "No. Once earned, your commission is recorded in the smart contract. Even if the platform went offline, the smart contract would continue operating and you could still withdraw your funds.",
    },
    {
      question: "Which blockchains are supported?",
      answer: "Currently deployed on Ethereum mainnet and Polygon. Arbitrum and Base deployments coming soon.",
    },
  ]

  return (
    <section className="bg-muted/30 py-20 md:py-32">
      <div className="container mx-auto px-4">
        <h2 className="mb-4 text-center text-balance text-4xl font-bold md:text-5xl">Common Questions</h2>

        <div className="mx-auto mt-16 max-w-3xl">
          <Accordion type="single" collapsible className="w-full">
            {faqs.map((faq, index) => (
              <AccordionItem key={index} value={`item-${index}`}>
                <AccordionTrigger className="text-left text-lg font-semibold">{faq.question}</AccordionTrigger>
                <AccordionContent className="text-pretty leading-relaxed text-muted-foreground">
                  {faq.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </div>
    </section>
  )
}

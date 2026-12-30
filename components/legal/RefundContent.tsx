import LegalLayout, { LegalCallout, LegalTable, legalDocumentParts } from '@/components/LegalLayout'
import { REFUND_SECTIONS, type AudienceView } from '@/lib/legal/audience'

const LAST_UPDATED = '20 December 2026'
const EFFECTIVE = '20 December 2026'

export default function RefundContent({ audience }: { audience: AudienceView }) {
  const { S, Only, SectionNo, DocLink } = legalDocumentParts(REFUND_SECTIONS, audience, 'en')
  /** The product the reader uses: 3eesh.life in its own version, Accez otherwise. */
  const brand = audience === 'sp' ? '3eesh.life' : 'Accez'
  return (
    <LegalLayout
      locale="en"
      title="Refund & Cancellation Policy"
      subtitle={audience === 'pm' ? 'How cancellations and refunds work for reservations and for charges Accez bills you, and who bears which fees.' : 'How cancellations and refunds work for 3eesh.life bookings and processing fees, and who bears which fees.'}
      lastUpdated={LAST_UPDATED}
      effectiveDate={EFFECTIVE}
      doc="refund-policy"
      sections={REFUND_SECTIONS}
      audience={audience}
    >
      <LegalCallout title="The one thing to understand first">
        <p>
          {brand} processes payments, but {brand} is <strong>not the seller</strong> of what was
          booked. This policy explains how refunds and fees are handled.
        </p>
      </LegalCallout>

      <S id="overview" title="Overview: which policy applies to you">
        <Only for="pm">
          <LegalTable
            head={['What was paid for', 'Who sets the terms', 'Details']}
            rows={[
              [
                <strong key="a">A stay in a unit</strong>,
                'You, the property manager, per unit',
                <>The cancellation policy set for the unit (section <SectionNo to="reservations" />)</>,
              ],
              [
                <strong key="c">The Accez channel manager add-on</strong>,
                'Accez',
                <>Non-refundable for the month already paid; the add-on stays active to the end of that month (section <SectionNo to="billing" />)</>,
              ],
              [
                <strong key="f">The Accez 1% processing fee</strong>,
                'Accez',
                <>Follows the money you keep: reversed in full on a full refund, reduced in proportion on a partial refund (section <SectionNo to="fees-on-refund" />)</>,
              ],
              [
                <strong key="d">A property purchase payment</strong>,
                'The seller and the sale contract',
                <>Handled outside the platform (section <SectionNo to="sales" />)</>,
              ],
            ]}
          />
        </Only>
        <Only for="sp">
          <LegalTable
            head={['What was paid for', 'Who sets the terms', 'Details']}
            rows={[
              [
                <strong key="c">A 3eesh.life processing fee</strong>,
                '3eesh.life',
                <>Follows the money you keep: reversed in full on a full refund, reduced in proportion on a partial refund (section <SectionNo to="fees-on-refund" />)</>,
              ],
            ]}
          />
        </Only>
      </S>

      <S id="reservations" title="Unit reservations and stays">
        <p>
          Each unit can carry its own cancellation policy, set by the property manager. Where one
          has been set, <strong>it is the policy that applies</strong>, and the guest is shown it
          before confirming the booking.
        </p>
        <p>
          The platform lets you set that policy however you choose, including a scale that varies
          with how much notice the guest gives before check-in. Whatever you set is what applies.
        </p>
        <LegalCallout tone="warning" title={`${brand} does not impose a cancellation policy`}>
          <p>
            {brand} does not set the cancellation policy. The terms that apply to a booking are the
            terms you set for that unit and that were shown to the guest before they confirmed.
          </p>
        </LegalCallout>
        <p>
          Payment provider fees on a refund follow the payment processor&apos;s own rules. Where
          the processor does not return its fee, the amount that reaches the guest is the amount you
          approve less that fee (see section <SectionNo to="fees-on-refund" />).
        </p>
      </S>


      <S id="deposits" title="Deposits and part payments">
        <Only for="sp">
          <p>
            Some bookings are taken with a deposit, with the balance payable later or directly to the
            business. Where a deposit was taken through the platform:
          </p>
        </Only>
        <Only for="pm">
          <p>Where a reservation was paid with a deposit through the platform:</p>
        </Only>
        <ul>
          <Only for="pm" as="li">refund calculations apply to the amount <strong>actually collected</strong>, not the full booking value;</Only>
          <Only for="sp" as="li">refund calculations apply to the amount <strong>actually collected</strong>, not the full booking value;</Only>
          <Only for="pm" as="li">the processing fee on the deposit follows the money you keep: if you keep the deposit, the fee is 1% of the amount you keep, and if you refund it in full or in part, the fee is reversed or reduced in proportion (section <SectionNo to="fees-on-refund" />).</Only>
          <Only for="sp" as="li">where the booking is cancelled or the customer does not show up, the processing fee on the deposit follows the money you keep: if you keep the deposit, the fee is 1% of the amount you keep, and if you refund it in full or in part, the fee is reversed or reduced in proportion (section <SectionNo to="fees-on-refund" />); and</Only>
          <Only for="sp" as="li">any balance a customer paid you directly, outside the platform, is a matter between you and that customer. We do not hold that money and cannot refund it.</Only>
        </ul>
        <Only for="pm">
          <h3>Security deposits on tenancies</h3>
          <p>
            Security deposits recorded against a lease are <strong>record-keeping entries</strong>.
            The platform tracks the amount and whether it is refundable, but it does{' '}
            <strong>not</strong> hold or move that money. Return of a security deposit is entirely a
            matter between the tenant and the property manager, under the tenancy agreement and
            applicable law.
          </p>
        </Only>
      </S>

      <S id="billing" title={audience === 'pm' ? 'Channel manager add-on fees' : '3eesh.life processing fees'}>
        <Only for="pm">
          <p>
            The channel manager add-on is billed monthly in advance, and add-on fees are{' '}
            <strong>non-refundable</strong>, including for part of a month and for time left unused
            after a cancellation.
          </p>
          <p>
            When you cancel, the add-on remains active until the end of the month you have already
            paid for; it simply does not renew.
          </p>
          <p>We will refund an add-on fee where:</p>
          <ul>
            <li>we charged you in error, or charged an amount you did not agree to;</li>
            <li>we withdraw the add-on, or a material part of it, during a month you have paid for, in which case a pro-rata refund applies for the unused remainder; or</li>
            <li>a refund is required by applicable Saudi law.</li>
          </ul>
        </Only>
        <Only for="sp">
          <p>
            Joining 3eesh.life is free and there is no monthly fee. We charge a 1% processing fee on
            bookings, as set out in our <DocLink to="terms">Terms of Service</DocLink>. When a
            booking is refunded, cancelled or a no-show, the processing fee follows the money you keep,
            as set out in section <SectionNo to="fees-on-refund" />.
          </p>
          <p>In addition, we will refund a processing fee where:</p>
          <ul>
            <li>we charged it in error, or charged an amount you did not agree to; or</li>
            <li>a refund is required by applicable Saudi law.</li>
          </ul>
        </Only>
        <p>
          Requests for a refund of a fee we charged you should go to{' '}
          <a href="/support/">our support form</a> with the invoice or booking reference.
        </p>
      </S>

      <S id="fees-on-refund" title="What happens to fees when money is refunded">
        <p>
          This is the part most policies leave vague. It has a direct effect on how much money
          actually comes back, so it is set out here explicitly.
        </p>

        <h3>{brand} processing fee (1%)</h3>
        <p>The processing fee follows the money you keep:</p>
        <ul>
          <li>if the customer receives a full refund, the processing fee on that booking is reversed in full;</li>
          <li>if the customer receives a partial refund, the processing fee is reduced in proportion;</li>
          <li>
            if a booking is cancelled or the customer does not show up and you keep nothing, there
            is no processing fee; and
          </li>
          <li>
            if you keep a deposit, or a cancellation or no-show charge, the processing fee is 1% of
            the amount you keep.
          </li>
        </ul>
        <p>
          A refund of the full amount you approve counts as a full refund, even where the payment processor keeps its own fee. For example, a SAR 500 booking carries a processing fee of SAR 5. If SAR 200 is refunded to
          the customer, the fee drops to SAR 3.
        </p>

        <h3>Payment provider fees</h3>
        <p>
          Payment provider fees on a refunded payment follow the payment processor&apos;s own
          rules (Stripe or Tap). The processor sets them, not us, and we cannot promise they are
          returned.
        </p>
        <Only for="pm">
          <LegalCallout tone="warning" title="Payment provider fees on reservation refunds">
            <p>
              For unit reservation refunds, any payment provider fee the processor keeps is{' '}
              <strong>deducted from the refund</strong>, so even on a full refund the guest can receive
              slightly less than they paid. The refund record shows the deduction, so you can see
              exactly what was withheld and why.
            </p>
          </LegalCallout>
        </Only>
      </S>

      <S id="how-to-request" title="How to request a refund">
        <Only for="pm">
          <LegalTable
            head={['Who', 'How a refund is handled']}
            rows={[
              [
                'A guest who booked a stay with you',
                'They cancel through the platform, or contact you. Cancelling applies the cancellation policy set for the unit.',
              ],
              [
                'You, the property manager',
                'Approve or reject refund requests from your dashboard, or issue a refund directly.',
              ],
              [
                'You, about a fee Accez charged you',
                <>Contact us through <a key="e" href="/support/">our support form</a> with your invoice reference.</>,
              ],
            ]}
          />
        </Only>
        <Only for="sp">
          <LegalTable
            head={['Who', 'How a refund is handled']}
            rows={[
              [
                'You, about a fee 3eesh.life charged you',
                <>Contact us through <a key="f" href="/support/">our support form</a> with your invoice reference.</>,
              ],
            ]}
          />
        </Only>
        <p>
          Refunds are returned to the <strong>original payment method</strong>. We cannot send a
          refund to a different card or account. If the original card has expired or been closed,
          the refund normally still reaches you through your card issuer. Contact your bank
          if it does not appear.
        </p>
      </S>

      <S id="timing" title="How long a refund takes">
        <p>
          Once approved, the refund is submitted to our payment processor, which submits it to the
          customer&apos;s bank or card issuer. <strong>From that point the timing is set by the
          processor and the bank, not by us.</strong> The figures below are Stripe&apos;s own
          published statements about its refund handling. Where Tap processes the payment,
          Tap&apos;s own timings apply.
        </p>
        <LegalTable
          head={['What Stripe states', 'Time it gives']}
          rows={[
            [
              'A refund appears on the customer’s statement as a credit',
              'Approximately 5 to 10 business days after the refund is submitted, depending on the bank',
            ],
            [
              'A failed refund is returned by the bank and added back to the account balance',
              'Up to 30 days from when the refund was requested',
            ],
            [
              'A trace reference for the refund (ARN, STAN or RRN) becomes available',
              'Up to 7 business days after the refund is initiated, where the financial partner supports one',
            ],
          ]}
          caption="These are Stripe’s published figures at the date of this policy and it may change them. We do not control them and cannot shorten them."
        />
        <LegalCallout title="A refund issued soon after payment looks different">
          <p>
            Stripe states that a refund issued shortly after the original charge is
            handled as a <strong>reversal</strong> rather than a refund: the original charge drops
            off the statement and <strong>no separate credit is issued</strong>. A trace reference
            is not available for a reversal, because the original charge is not processed.
          </p>
        </LegalCallout>
        <p>
          A refund can fail where the bank or card issuer cannot process it, for example a
          closed or cancelled account. The amount returns to us within the period above, and we will
          then contact you to arrange another way to return it. Refunds to an expired or cancelled
          card are handled by the card issuer, which usually credits a replacement card or, if there
          is none, returns the money by another route.
        </p>
      </S>

      <S id="chargebacks" title="Chargebacks and payment disputes">
        <p>
          If you believe a charge is wrong, <strong>please contact us or the business you booked
          with first</strong>. Most issues are resolved faster that way than through a bank dispute,
          which can take weeks or months.
        </p>
        <p>
          If you do raise a dispute with your bank, the disputed amount and any dispute fee are
          debited from {brand}, and we recover them from the business that received the payment. Both{' '}
          {brand} and that business may submit evidence to the card network, including booking
          records, messages and cancellation history.
        </p>
        <p>
          Raising a chargeback for a booking you actually received, after a refund has already been
          issued, or in place of following the cancellation policy you agreed to, may result in
          suspension of your account.
        </p>
      </S>

      <S id="sales" title="Property sale payments">
        <p>
          Payments recorded against a property sale (deposits, instalments and settlement
          amounts) are <strong>recorded</strong> in the platform but are made and returned{' '}
          <strong>outside</strong> it, directly between buyer and seller.
        </p>
        <p>
          {brand} does not hold, transfer or refund sale funds. Any refund of a sale payment is
          governed by the sale contract between the parties and by applicable Saudi law, including
          any rules on registration fees and taxes. Contact the seller or the brokerage, not us.
        </p>
      </S>

      <S id="exceptions" title="Exceptions and unusual circumstances">
        <Only for="pm">
          <p>
            A business using Accez may choose to issue a more generous refund than
            their policy requires. Nothing here prevents that.
          </p>
          <p>
            Where what was booked could not go ahead because of circumstances outside
            everyone&apos;s control (a natural event, an official restriction, a utility
            failure), we encourage the parties to reach a fair outcome, and we
            will support a business that chooses to refund in full. Accez does not decide
            those cases, and does not fund refunds beyond what was collected through the platform.
          </p>
        </Only>
        <p>
          Nothing in this policy limits rights you may have under mandatory Saudi consumer
          protection or e-commerce law.
        </p>
      </S>

      <S id="contact" title="Contact">
        <p>
          <strong>Cloud Valley LLC</strong>
          <br />
          Commercial registration: 1010637845
          <br />
          Riyadh, Kingdom of Saudi Arabia
        </p>
        <p>
          Billing and fee refunds:{' '}
          <a href="/support/">our support form</a>
          <br />
          General support: <a href="/support/">our support form</a>
        </p>
        <p>
          Related documents: <DocLink to="terms">Terms of Service</DocLink> &middot;{' '}
          <DocLink to="privacy">Privacy Policy</DocLink>
        </p>
      </S>
    </LegalLayout>
  )
}

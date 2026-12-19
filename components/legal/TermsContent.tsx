import LegalLayout, { LegalCallout, LegalTable, legalDocumentParts } from '@/components/LegalLayout'
import { TERMS_SECTIONS, type AudienceView } from '@/lib/legal/audience'

const LAST_UPDATED = '19 December 2026'
const EFFECTIVE = '25 August 2026'

export default function TermsContent({ audience }: { audience: AudienceView }) {
  const { S, Only, SectionNo, DocLink } = legalDocumentParts(TERMS_SECTIONS, audience, 'en')
  /** The product the reader uses: 3eesh.life in its own version, Accez otherwise. */
  const brand = audience === 'sp' ? '3eesh.life' : 'Accez'
  return (
    <LegalLayout
      locale="en"
      title="Terms of Service"
      subtitle={audience === 'pm' ? 'The agreement between you and Cloud Valley LLC governing your use of the Accez property management platform.' : 'The agreement between you and Cloud Valley LLC governing your use of 3eesh.life, the booking platform and marketplace for service businesses.'}
      lastUpdated={LAST_UPDATED}
      effectiveDate={EFFECTIVE}
      doc="terms"
      sections={TERMS_SECTIONS}
      audience={audience}
    >
      <LegalCallout title="Read this first">
        <p>
          These Terms are a binding agreement. They cover money, liability and the handling of
          other people&apos;s personal data, so the sections on{' '}
          <a href="#fees">platform fees</a>, <a href="#refunds">refunds and chargebacks</a>,{' '}
          <a href="#payouts">payouts</a> and <a href="#liability">limitation of liability</a>{' '}
          deserve particular attention. If you are accepting on behalf of a company, you confirm
          you are authorised to bind it.
        </p>
      </LegalCallout>

      <S id="about" title="Who we are and what this covers">
        <Only for="pm">
          <p>
            Accez is operated by <strong>Cloud Valley LLC</strong>{' '}
            (&ldquo;Accez&rdquo;, &ldquo;we&rdquo;, &ldquo;us&rdquo;), a company registered in the
            Kingdom of Saudi Arabia under commercial registration number{' '}
            <strong>1010637845</strong>.
          </p>
        </Only>
        <Only for="sp">
          <p>
            3eesh.life is a product of <strong>Cloud Valley LLC</strong>{' '}
            (&ldquo;Cloud Valley&rdquo;, &ldquo;we&rdquo;, &ldquo;us&rdquo;), a company registered
            in the Kingdom of Saudi Arabia under commercial registration number{' '}
            <strong>1010637845</strong>. Cloud Valley LLC owns and operates 3eesh.life and is the
            party you enter into these Terms with.
          </p>
        </Only>
        <p>These Terms govern your use of:</p>
        <ul>
          <Only for="pm" as="li">the Accez web platform, portals and mobile applications; and</Only>
          <Only for="sp" as="li">the 3eesh.life web platform, partner portal and mobile applications;</Only>
          <Only for="sp" as="li">
            the <strong>3eesh.life marketplace</strong>, where customers browse and book services; and
          </Only>
          <li>any related APIs, integrations and support we provide.</li>
        </ul>
        <p>
          By creating an account, accessing the platform, or making or accepting a booking through
          it, you agree to these Terms and to our{' '}
          <DocLink to="privacy">Privacy Policy</DocLink> and{' '}
          <DocLink to="refund-policy">Refund &amp; Cancellation Policy</DocLink>, which form part of this
          agreement. If you do not agree, do not use the platform.
        </p>
      </S>

      <S id="venue" title={`What ${brand} does and does not do`}>
        <Only for="pm">
          <p>
            Accez provides software. You run your business with it; we do not run it for you. That
            distinction matters, and this section states it plainly rather than leaving it to be inferred.
          </p>
        </Only>
        <Only for="sp">
          <p>
            3eesh.life provides software and a place for others to transact. That distinction matters, and
            this section states it plainly rather than leaving it to be inferred.
          </p>
        </Only>
        <Only for="pm">
          <p>
            <strong>What you get.</strong> The property manager portal is operations software for
            your business: property, unit and room records, leases and tenancies, reservations and
            stays, work orders and maintenance, staff with schedules and task assignment, resident
            and guest communication including message and email templates, a customer record, owner
            earnings statements and payout records, and your own billing with us. You
            operate your properties with it. We do not operate them with you.
          </p>
        </Only>
        <Only for="sp">
          <p>
            <strong>What you get.</strong> Two things. A <strong>listing on the 3eesh.life
            marketplace</strong>, where customers browse businesses, pick a service and a time and
            book you; and the <strong>3eesh.life partner portal</strong>, where you set up your
            business profile and venue, publish services with their durations and prices, manage
            your calendar and availability, add staff with their schedules and assign bookings to
            them, and see your bookings and billing. We list you and take the booking. We do not
            perform the service, set your prices, or employ you or your staff.
          </p>
        </Only>
        <p><strong>We do not:</strong></p>
        <ul>
          <Only for="pm" as="li">
            own, lease, manage, inspect or maintain any property, unit or room recorded on the
            platform;
          </Only>
          <Only for="pm" as="li">
            act as a party to any lease, tenancy, reservation or sale contract made through the
            platform; or
          </Only>
          <Only for="pm" as="li">act as a real estate broker, letting agent, or property manager.</Only>
          <Only for="sp" as="li">
            perform, supervise or inspect any service you list, whatever kind of service it is;
          </Only>
          <Only for="sp" as="li">act as a party to any booking a customer makes with you; or</Only>
          <Only for="sp" as="li">employ you or your staff, or act as your agent.</Only>
        </ul>
        <LegalCallout tone="warning" title="Disputes about what was booked or supplied">
          <p>
            Any dispute about what was booked or supplied (its condition, quality or safety,
            a cancellation, a deposit, or the conduct of anyone involved) is{' '}
            <strong>between the parties to that booking</strong>. We are not a party to it
            and do not adjudicate it. We may, at our discretion, provide records held on the
            platform to help the parties resolve it.
          </p>
        </LegalCallout>
      </S>

      <S id="eligibility" title="Eligibility and your account">
        <p>
          You must have full legal capacity to enter into contracts, and be using the platform for
          business or professional purposes, not purely personal ones. Accounts are for named
          people; you may not share credentials.
        </p>
        <p>
          You are responsible for everything done under your account. Keep your credentials secure,
          enable the account protections we offer, and tell us promptly at{' '}
          <a href="/support/">our support form</a> if you believe your account
          has been compromised.
        </p>
        <p>
          Where you add other people to your account, you confirm you have the authority and the
          lawful basis to provide their information to us, and you are responsible for what they do
          on the platform.
        </p>
      </S>

      <S id="pricing" title={audience === 'pm' ? 'Pricing and the channel manager add-on' : 'Pricing'}>
        <p>
          Joining {brand} is <strong>free</strong>,{' '}
          {audience === 'pm'
            ? 'with no plans to buy; the only monthly charge is the optional channel manager add-on.'
            : 'and there is no monthly fee.'}{' '}
          We charge a 3% platform fee on the bookings set out in section{' '}
          <SectionNo to="fees" />, which is also where you will find how it is calculated and
          collected.
        </p>
        <Only for="sp">
          <LegalCallout title="Who you pay and who pays you">
            <p>
              Every amount payable for 3eesh.life under these Terms, including the 3% platform fee,
              is charged by and payable to{' '}
              <strong>Cloud Valley LLC</strong>. Payments your customers make through 3eesh.life
              are collected through our payment processor, and we transfer your share to your
              connected account after the platform fee and the processing fees are deducted, as set out in the sections on payments, platform fees and payouts.
            </p>
          </LegalCallout>
        </Only>
        <Only for="pm">
          <p>
            <strong>Channel manager add-on.</strong> You can choose to add channel management, which
            synchronises availability, rates and reservations with Airbnb, Booking.com and Expedia
            through a third-party channel management provider (currently RoomCloud). It costs{' '}
            <strong>SAR 112.50 a month (USD 30)</strong>, VAT included where it applies. It is offered as a paid add-on because the
            channel management provider sets its own charges for the service.
          </p>
          <p>
            The add-on is billed monthly in advance through our payment processor and{' '}
            <strong>renews automatically</strong> each month until you cancel it. Cancelling takes
            effect at the end of the month you have already paid for; the add-on stays active until
            then.
          </p>
          <p>
            We may change the price of the add-on. We will give you reasonable advance notice before
            a change takes effect, and the new price applies from your next renewal. Continuing to
            use the add-on after that renewal is acceptance of the new price.
          </p>
          <p>
            Add-on fees already paid are non-refundable except where the{' '}
            <DocLink to="refund-policy">Refund &amp; Cancellation Policy</DocLink> or applicable Saudi law
            says otherwise.
          </p>
        </Only>
      </S>

      <S id="payments" title="Payments, our processor and merchant of record">
        <p>
          Card payments are handled by licensed third-party{' '}
          <strong>payment processors</strong>: <strong>Stripe</strong> or <strong>Tap</strong>.
          The processor that handles your transactions is shown in your account, and its own
          agreement and fees apply to the transactions it handles. We may appoint an additional or
          different payment processor. If we do, we will identify it in your account before it is
          used for your transactions. Changing processor does not change the platform fees we
          charge.
        </p>
        <p>
          Where you receive money through the platform, you must complete your payment
          processor&apos;s onboarding and are bound by its agreement in addition to these Terms.
          Where the processor is Stripe, that is the{' '}
          <a href="https://stripe.com/legal/connect-account" target="_blank" rel="noopener noreferrer">
            Stripe Connected Account Agreement
          </a>
          . The processor carries out its own identity and business verification. We do not
          control its decisions, and it may limit or suspend your account with it independently
          of us.
        </p>
        <p>
          <strong>Card details are never held by {brand}.</strong> Card data is entered directly into
          fields hosted by the payment processor and does not reach our servers. We store only the
          processor&apos;s references, never a card number.
        </p>
        <LegalCallout title="Who the merchant of record is">
          <p>
            For payments taken through the platform, the charge is created on the{' '}
            <strong>{brand} platform account</strong> and the relevant share is then transferred to
            your connected account. This means {brand} is the settlement merchant, and refunds and
            card disputes are debited from the {brand} account in the first instance.
          </p>
          <p>
            That is a mechanical fact about how funds move. It does{' '}
            <strong>not</strong> make us the seller of your goods or services, or a party to your
            contract with your customer. Where a refund or chargeback relates to your booking, we
            are entitled to recover it from you, including by reversing the corresponding transfer,
            deducting from amounts we owe you, or setting it off against future payouts.
          </p>
        </LegalCallout>
      </S>

      <S id="fees" title="Platform fees">
        <p>
          {audience === 'sp'
            ? 'We charge a platform fee of 3% on every booking a customer makes through 3eesh.life, whether they book on the 3eesh.life marketplace or on your own 3eesh.life booking page, and whether they pay online or at the venue. Bookings you add yourself, for example a phone or walk-in booking you enter in your calendar, carry no platform fee, unless the customer pays for that booking through the platform, in which case the 3% applies.'
            : 'We charge a platform fee of 3% on every unit reservation and every service booking paid through Accez. Reservations that come in from Airbnb, Booking.com or Expedia carry no Accez platform fee, because those channels collect the payment. Reservations you or your staff enter yourselves carry the fee only when they are paid through Accez.'}{' '}
          Where a booking is paid online through the platform, the fee is deducted from your payout
          at the time the payment is processed, before funds reach you.
        </p>
        <Only for="pm">
          <p>The fee depends on the type of transaction:</p>
          <LegalTable
            head={['Transaction type', 'Fee basis']}
            rows={[
              ['Unit reservations paid through Accez', '3% of the amount paid through Accez.'],
              [
                "Resident and guest bookings of your property's services paid through Accez",
                '3% of the amount paid through Accez.',
              ],
              [
                'Reservations from Airbnb, Booking.com or Expedia',
                'No Accez platform fee.',
              ],
            ]}
            caption="The rate applicable to your account is shown in the platform and in your order form."
          />
        </Only>
        <Only for="sp">
          <p>The fee on bookings:</p>
          <LegalTable
            head={['Transaction type', 'Fee basis']}
            rows={[
              [
                'Bookings customers make on the 3eesh.life marketplace or on your own 3eesh.life booking page',
                '3% of the booking value, whether the customer pays online or at the venue.',
              ],
              [
                'Bookings you add yourself, for example a phone or walk-in booking',
                'No platform fee, unless the customer pays for the booking through the platform, in which case 3% applies.',
              ],
            ]}
            caption="The fee applicable to your account is shown in your 3eesh.life dashboard. We may agree different rates with individual businesses."
          />
          <p>
            <strong>Bookings paid at the venue.</strong> Where a customer books through 3eesh.life and
            pays you at the venue rather than through the platform, the 3% platform fee is still due
            and we bill it to you later, on the booking price shown in 3eesh.life after any discount.
            Bookings you mark as cancelled or as a no-show, where you keep nothing, are not billed. For this you must keep a credit card or bank account on file
            with us, or sign an agreement with us to be invoiced. The card or bank account is held
            and processed by our payment processor (Stripe or Tap). When you add the card or bank
            account for this purpose, you authorise us to charge it for these fees. Unpaid fees
            remain payable, including after your account is closed.
          </p>
        </Only>
        <p><strong>How the fee is calculated:</strong></p>
        <ul>
          <li>
            it is 3% of the amount the customer pays for the booking, after any discount, and
            including any extras booked with it;
          </li>
          <Only for="sp" as="li">
            <strong>tips are not subject to platform fees</strong> and pass to you in full;
          </Only>
          <Only for="pm" as="li">
            where only part of a reservation or booking is paid through Accez, for example a
            deposit, the fee is charged on the amount actually paid through Accez; and
          </Only>
          <Only for="sp" as="li">
            where a booking is taken with a deposit, the fee is still 3% of the booking value: the
            part on the deposit is charged when the deposit is paid, and the rest is billed to you
            later if the booking goes ahead, as for bookings paid at the venue; and
          </Only>
          <li>
            where a booking is refunded or cancelled, or the customer does not show up, the fee follows the money you
            keep, as set out in section <SectionNo to="refunds" />.
          </li>
        </ul>
        <p>
          {audience === 'sp'
            ? 'For example, a SAR 200 booking paid online carries a platform fee of SAR 6, deducted from your payout. The same SAR 200 booking paid at the venue carries a platform fee of SAR 6, billed to you later. If SAR 100 of a SAR 200 booking is refunded to the customer, the fee drops to SAR 3.'
            : 'For example, a SAR 200 booking paid online carries a platform fee of SAR 6, deducted from your payout. If SAR 100 of it is refunded to the customer, the fee drops to SAR 3.'}
        </p>
        <p>
          <strong>Payment processing fees.</strong> The 3% platform fee is separate from any
          payment processing fees that apply. Processing fees depend on the provider (Stripe or
          Tap), the payment method and the merchant agreement. They are not part of our platform
          fee, and our platform fee does not include them.
        </p>
        <LegalCallout tone="warning" title="Payment processing fees are set by the processor, not by us">
          <p>
            Each payment processor charges its own fees on the transactions it handles. They are
            deducted by the processor, borne by the party receiving the funds, and we add nothing on
            top. Where Tap processes the payment, its fees are set by Tap and by the merchant
            agreement. Where Stripe processes the payment, the rates below are Stripe&apos;s
            published rates, and each links to the page we took it from.
          </p>
          <LegalTable
            head={['Stripe fee', 'Rate', 'Source']}
            rows={[
              [
                'Base, per successful card transaction',
                <strong key="r1">2.9% + USD 0.30</strong>,
                <a key="s1" href="https://stripe.com/pricing" target="_blank" rel="noopener noreferrer">stripe.com/pricing</a>,
              ],
              [
                'International card (issued outside our account\u2019s country)',
                <strong key="r2">+ 1.5%</strong>,
                <a key="s2" href="https://stripe.com/pricing" target="_blank" rel="noopener noreferrer">stripe.com/pricing</a>,
              ],
              [
                'Currency conversion',
                <strong key="r3">+ 1%</strong>,
                <a key="s3" href="https://stripe.com/pricing" target="_blank" rel="noopener noreferrer">stripe.com/pricing</a>,
              ],
            ]}
            caption="Stripe’s published rates as at 26 August 2026. They apply only to payments Stripe processes, not to payments Tap processes. Stripe sets them and may change them; its published page prevails over this table. The three are cumulative where all apply. Stripe does not offer accounts established in Saudi Arabia, so the international card fee applies to most Saudi-issued cards it processes."
          />
          <p>
            When a payment is refunded, the processing fee follows the processor&apos;s own rules,
            and we cannot promise it is returned (for Stripe, see{' '}
            <a href="https://docs.stripe.com/refunds" target="_blank" rel="noopener noreferrer">docs.stripe.com/refunds</a>
            ). If we change payment processor, the fees that apply may change and the processor then
            in use will be identified in your account.
          </p>
        </LegalCallout>
        <p>
          We may change platform fees on reasonable notice. Where a change is scheduled in advance
          for your account, the platform will show the new rate and the date it takes effect.
        </p>
      </S>

      <S id="payouts" title="Payouts">
        <p>
          Funds owed to you accumulate in your connected account with the payment processor after
          platform fees and processing fees are deducted. <strong>Payouts are initiated on request</strong> through
          the platform rather than on an automatic schedule, so you control when funds move to your
          bank account.
        </p>
        <p>Payouts are only available once the payment processor has completed verification of your connected account and enabled payouts on it. Until then, funds accumulate but cannot be withdrawn. We do not control the timing of the processor&apos;s verification.</p>
        <p>
          We may delay the release of funds where a booking is still within a cancellation or
          refund window, where we are investigating suspected fraud or a breach of these Terms, or
          where we are required to do so by law or by the payment processor.
        </p>
      </S>

      <S id="tax" title="Tax and invoicing">
        <p>
          You are responsible for determining, charging, collecting, reporting and remitting all
          taxes arising from your own sales and services, including value added tax at
          the applicable Saudi rate, and for issuing compliant tax invoices to your customers.
        </p>
        <p>
          {audience === 'pm'
            ? 'Our prices, the 3% platform fee and the channel manager add-on, include VAT where it applies.'
            : 'Our prices, including the 3% platform fee, include VAT where it applies.'}{' '}
          We do not provide tax or legal advice.
        </p>
      </S>

      <S id="refunds" title="Refunds, cancellations and chargebacks">
        <p>
          Refund entitlements are set out in full in our{' '}
          <DocLink to="refund-policy">Refund &amp; Cancellation Policy</DocLink>, which forms part of these
          Terms.
        </p>
        <Only for="pm">
          <p>In summary:</p>
          <ul>
            <li>
              <strong>Unit reservations</strong> follow the cancellation policy set for the unit.
            </li>
          </ul>
        </Only>
        <p>
          <strong>Our platform fee on refunds, cancellations and no-shows.</strong> The platform fee
          follows the money you keep:
        </p>
        <ul>
          <li>if the customer receives a full refund, the platform fee on that booking is reversed in full;</li>
          <li>if the customer receives a partial refund, the platform fee is reduced in proportion;</li>
          <li>
            if a booking is cancelled or the customer does not show up and you keep nothing, there
            is no platform fee; and
          </li>
          <li>
            if you keep a deposit, or a cancellation or no-show charge, the platform fee is 3% of
            the amount you keep.
          </li>
        </ul>
        <p>
          A refund of the full amount you approve counts as a full refund, even where the payment processor keeps its own fee. Payment processing fees on a refunded payment follow the payment processor&apos;s own
          rules, and we cannot promise they are returned.
        </p>
        <p>
          <strong>Chargebacks.</strong> If a customer disputes a card payment, the disputed amount
          and any dispute fee are debited from the {brand} platform account, and we are entitled to
          recover the full amount from you. You agree to cooperate promptly in contesting disputes,
          including providing evidence within the deadlines the card networks set. Excessive
          chargebacks may result in suspension.
        </p>
        <p>
          <strong>Negative balances.</strong> If refunds, reversals or chargebacks exceed your
          available balance, you must repay the shortfall on demand, and you authorise us to
          recover it from future receipts.
        </p>
      </S>

      <S id="providers" title="Businesses on the 3eesh.life marketplace">
        <p>
          You are an <strong>independent business</strong>. Nothing in these Terms creates an
          employment, agency, partnership or joint-venture relationship between you and us. You
          decide what services you offer, your prices, your availability and how you perform the
          work. You are responsible for your own licences, permits, insurance, tax, staff and
          equipment.
        </p>
        <p>You are responsible for:</p>
        <ul>
          <li>the accuracy of your listing, prices, durations and photographs;</li>
          <li>performing bookings you accept, and for the quality and safety of your work;</li>
          <li>your own cancellation and no-show policy, and honouring it;</li>
          <li>customer service for your own bookings, including complaints and remedies; and</li>
          <li>complying with all laws applicable to your trade.</li>
        </ul>
        <p>
          By listing, you grant us a non-exclusive, worldwide, royalty-free licence to display your
          business name, description, images, service list and prices for the purpose of operating
          and promoting the marketplace. You can remove your listing at any time; this licence ends
          when the listing is removed, save for copies retained in backups, records or material
          already published.
        </p>
        <p>
          <strong>Reviews.</strong> Customers may leave ratings and reviews. Reviews are published
          as submitted. You may respond publicly and may report a review that breaches these Terms,
          but you may not require, incentivise or condition service on a favourable review, and you
          may not delete a review because you disagree with it.
        </p>
      </S>

      <S id="customer-content" title="Your content, your customers, your policies">
        <Only for="pm">
          <p>
            You keep ownership of everything you upload: property and unit records,
            documents, photographs, contracts and messages
            (&ldquo;<strong>Your Content</strong>&rdquo;).
          </p>
        </Only>
        <Only for="sp">
          <p>
            You keep ownership of everything you upload: your service listings, descriptions,
            pricing, photographs, documents and messages
            (&ldquo;<strong>Your Content</strong>&rdquo;).
          </p>
        </Only>
        <p>
          You grant us a licence to host, store, copy, transmit, display and process Your Content
          strictly to operate and support the platform for you, and to comply with law. We do not
          sell Your Content and do not use it to advertise to your customers.
        </p>
        <p>
          <strong>Legal text you publish to your own customers</strong> is <strong>your</strong>{' '}
          content and your responsibility. We host and display it; we do not review it, and we are
          not responsible for its legality, accuracy or enforceability.
        </p>
        <Only for="pm">
          <p>
            The same applies to lease and sale contract documents generated from templates in the
            platform. The platform assembles a document from the information and clauses{' '}
            <strong>you</strong> supply. It is not legal advice, we do not verify that a document is
            valid or enforceable in your jurisdiction, and you should have your contract templates
            reviewed by a qualified lawyer.
          </p>
        </Only>
      </S>

      <S id="acceptable-use" title="Acceptable use">
        <p>You must not, and must not permit anyone else to:</p>
        <ul>
          <li>use the platform for anything unlawful, or in breach of Saudi law;</li>
          <li>upload content that is fraudulent, defamatory, obscene, or infringes someone&apos;s rights;</li>
          <Only for="sp" as="li">list a service you are not licensed or qualified to perform;</Only>
          <Only for="pm" as="li">misrepresent a property, unit, price or availability;</Only>
          <Only for="sp" as="li">misrepresent a service, its price, its duration or your availability;</Only>
          <li>
            upload personal data about another person without a lawful basis, or upload special
            categories of data where you have no lawful basis to do so;
          </li>
          <li>
            send marketing to anyone without the consent required by Saudi law, or use contact
            details obtained through the platform for unrelated marketing;
          </li>
          <Only for="pm" as="li">
            attempt to circumvent platform fees by moving a reservation or payment taken through the
            platform off-platform in order to avoid them;
          </Only>
          <Only for="sp" as="li">
            attempt to circumvent platform fees by taking a booking introduced through the platform
            off-platform in order to avoid them;
          </Only>
          <li>
            probe, scan, penetration-test, scrape, reverse-engineer or overload the platform, or
            access data belonging to another account; or
          </li>
          <li>resell or white-label the platform without our written agreement.</li>
        </ul>
      </S>

      <S id="integrations" title="Third-party services and integrations">
        <p>
          The platform interoperates with third-party services, including payment processing,
          messaging and email delivery, media storage, mapping and error monitoring. Those services are operated by their providers under their
          own terms, and we are not responsible for their acts, omissions, availability or pricing.
        </p>
        <Only for="pm">
        <LegalCallout title="How reservation channels actually connect">
          <p>
            Reservation synchronisation with external booking channels operates through{' '}
            <strong>calendar feed import and export</strong> and, if you choose the optional paid
            channel manager add-on (section <SectionNo to="pricing" />), through a connected channel
            management service. It does not depend on us holding an account or a direct API
            relationship with any particular booking site, and we make no commitment that any
            specific channel is or will remain connected.
          </p>
        </LegalCallout>
        </Only>
        <p>
          Where you connect a third-party account, you confirm you are entitled to do so and that
          doing so does not breach that service&apos;s terms.
        </p>
      </S>

      <S id="data" title="Data protection">
        <p>
          Our handling of personal data is described in the{' '}
          <DocLink to="privacy">Privacy Policy</DocLink>. In summary, and for the purposes of the Saudi
          Personal Data Protection Law:
        </p>
        <ul>
          <Only for="pm" as="li">
            for personal data you upload about your tenants, residents, owners, staff and
            customers, <strong>you</strong> decide the purposes and means, and we process it on
            your instructions;
          </Only>
          <Only for="sp" as="li">
            for personal data you hold about your own customers and staff, <strong>you</strong>{' '}
            decide the purposes and means, and we process it on your instructions;
          </Only>
          <li>
            for account, billing, security and product-improvement data, and for data relating to
            people who deal with {brand} directly, <strong>we</strong> determine the purposes; and
          </li>
          <li>
            we do not intend to act as joint controllers with you; each of us is responsible for
            our own processing.
          </li>
        </ul>
        <p>
          You are responsible for giving the people whose data you upload the notices, and
          obtaining the consents, that the law requires, including consent for any marketing
          you send through the platform. You must not instruct us to process personal data in a way
          that would breach the law.
        </p>
      </S>

      <S id="ip" title="Intellectual property">
        <p>
          The platform, its software, design, documentation and trade marks are owned by us or our
          licensors. We grant you a limited, non-exclusive, non-transferable, revocable right to use
          the platform while your account is open, for your own business purposes.
        </p>
        <p>
          You may not copy, modify, create derivative works from, or attempt to derive the source
          code of the platform, except to the extent that restriction is prohibited by law.
        </p>
        <p>
          If you send us feedback or suggestions, we may use them without obligation or
          compensation. We may also produce aggregated and de-identified statistics from platform
          usage, provided they do not identify you, your customers or any individual.
        </p>
      </S>

      <S id="availability" title="Availability, support and changes">
        <p>
          We aim to keep the platform available and to resolve problems promptly, but we do not
          guarantee uninterrupted or error-free operation. Maintenance, third-party outages and
          events beyond our control can interrupt service.
        </p>
        <p>
          Unless we have separately agreed a written service level agreement with you, no uptime
          commitment, response time or service credit applies.
        </p>
        <p>
          We develop the platform continuously. Features may be added, changed or removed.
          {audience === 'pm'
            ? ' We will not make a change that materially reduces the core functionality of the channel manager add-on during a month you have paid for, without giving you notice and, where the change is materially adverse to you, a pro-rata refund for the unused remainder of that month.'
            : null}
        </p>
        <p>
          We may amend these Terms. For material changes we will give reasonable notice before they
          take effect. Continuing to use the platform after that date is acceptance. If you do not
          accept, you may terminate and stop using the platform.
        </p>
      </S>

      <S id="warranties" title="Disclaimers">
        <p>
          To the fullest extent permitted by law, the platform is provided{' '}
          <strong>&ldquo;as is&rdquo; and &ldquo;as available&rdquo;</strong>, and we disclaim all
          warranties, conditions and representations not expressly stated in these Terms, whether
          express, implied or statutory, including implied warranties of merchantability, fitness
          for a particular purpose and non-infringement.
        </p>
        <p>We specifically do not warrant that:</p>
        <ul>
          <li>the platform will be uninterrupted, secure or free of errors;</li>
          <Only for="pm" as="li">
            any owner, resident, guest or customer you deal with is trustworthy, licensed, solvent
            or suitable;
          </Only>
          <Only for="sp" as="li">
            any customer who books you is trustworthy, or that any business listed alongside you is
            licensed, solvent or suitable;
          </Only>
          <Only for="pm" as="li">
            any document, contract or report generated by the platform is legally valid, complete
            or enforceable; or
          </Only>
          <Only for="sp" as="li">
            any document or report generated by the platform is legally valid, complete or
            enforceable; or
          </Only>
          <li>
            any calculation, statement or report is free of error. You should verify figures
            before relying on them.
          </li>
        </ul>
        <p>
          Nothing in these Terms excludes liability that cannot lawfully be excluded, including for
          fraud or fraudulent misrepresentation.
        </p>
      </S>

      <S id="liability" title="Limitation of liability">
        <LegalCallout tone="warning" title="What this section does not limit">
          <p>
            Nothing in this section limits or excludes: (a) liability for death or personal injury
            caused by negligence; (b) liability for fraud or fraudulent misrepresentation; (c) any
            right to compensation you have under the Personal Data Protection Law, which is a
            statutory right and is not capped by this agreement; or (d) any remedy that consumer
            protection law gives you and does not allow to be limited by contract.
          </p>
        </LegalCallout>
        <p>
          To the fullest extent permitted by law, neither party is liable for indirect, incidental,
          special, consequential or punitive loss, or for loss of profit, revenue, goodwill,
          business opportunity, or loss or corruption of data, however arising.
        </p>
        <Only for="pm">
          <p>
            We are not liable for losses arising from the conduct, acts or omissions of your
            tenants, residents, owners, guests or any other user of the platform, or from any
            dispute between you and them.
          </p>
        </Only>
        <Only for="sp">
          <p>
            We are not liable for losses arising from what any other user of the platform sells,
            supplies, prices or agrees, or from their conduct, acts or omissions, or from any dispute
            between them.
          </p>
        </Only>
      </S>

      <S id="indemnity" title="Indemnity">
        <p>
          You will indemnify and hold harmless Cloud Valley LLC, its affiliates, officers and
          employees against claims, losses, liabilities, damages, costs and reasonable legal fees
          arising out of or relating to:
        </p>
        <ul>
          <li>your use of the platform;</li>
          <Only for="pm" as="li">Your Content, contract templates and customer-facing policies;</Only>
          <Only for="sp" as="li">Your Content, your listings and your customer-facing policies;</Only>
          <Only for="pm" as="li">your tenancies, sales, reservations or stays;</Only>
          <Only for="sp" as="li">the services you provide and the bookings you accept;</Only>
          <li>your breach of these Terms or of any applicable law; or</li>
          <li>
            your handling of personal data, including any claim by a person whose data you uploaded.
          </li>
        </ul>
        <p>
          We will notify you of any claim, allow you to control the defence with counsel reasonably
          acceptable to us, and cooperate at your expense. You may not settle a claim in a way that
          imposes an obligation or admission on us without our written consent.
        </p>
      </S>

      <S id="suspension" title="Suspension and termination">
        <p>
          You may stop using the platform at any time
          {audience === 'pm' ? <>, and cancel the channel manager add-on as described in section <SectionNo to="pricing" /></> : null}.
        </p>
        <p>
          We may suspend or restrict access immediately where we reasonably believe it is necessary
          to prevent fraud, protect the platform or its users, comply with law or a request from
          a payment processor or a card network, or address a serious breach of these Terms. Where practical we
          will tell you why and what is needed to restore access.
        </p>
        <p>
          We may terminate this agreement for material breach that is not remedied within{' '}
          <strong>30 days</strong> of written notice, or immediately where the breach is not capable
          of remedy.
        </p>
        <p>
          <strong>On termination:</strong> your right to use the platform ends; fees already accrued
          remain payable; and any funds legitimately owed to you remain payable subject to any
          refunds, chargebacks or amounts you owe us.
        </p>
        <LegalCallout tone="warning" title="Export your data before you leave">
          <p>
            You are responsible for exporting your data before your account closes. After
            termination we are not obliged to retain or make available data associated with your
            account, other than what we must keep by law. If you need an export, ask us{' '}
            <strong>before</strong> you terminate, and we will make reasonable efforts to help.
          </p>
        </LegalCallout>
      </S>

      <S id="law" title="Governing law and disputes">
        <p>
          These Terms and any dispute arising out of or in connection with them, including
          non-contractual disputes, are governed by the laws of the{' '}
          <strong>Kingdom of Saudi Arabia</strong>.
        </p>
        <p>
          The parties will first attempt in good faith to resolve any dispute through discussion. If
          it is not resolved within <strong>30 days</strong>, it will be submitted to the competent
          courts of the Kingdom of Saudi Arabia, sitting in <strong>Riyadh</strong>, which have
          exclusive jurisdiction.
        </p>
        <p>
          Nothing in this section prevents either party from seeking urgent injunctive or interim
          relief from any court of competent jurisdiction.
        </p>
        <p>
          <strong>If you are a consumer.</strong> Nothing in this section removes any right you have
          to bring a claim before the court or authority that consumer protection law makes
          available to you, or requires you to give up a protection that law does not allow to be
          given up by contract.
        </p>
      </S>

      <S id="general" title="General">
        <p>
          <strong>Entire agreement.</strong> These Terms, the Privacy Policy, the Refund &amp;
          Cancellation Policy and any order form you sign form the whole agreement between us on
          this subject and replace any earlier understanding.
        </p>
        <p>
          <strong>Order of precedence.</strong> If there is a conflict, a signed order form prevails
          over these Terms, and these Terms prevail over the other policies, except that the Privacy
          Policy prevails on the handling of personal data.
        </p>
        <p>
          <strong>Assignment.</strong> You may not assign this agreement without our written
          consent. We may assign it to an affiliate or in connection with a merger, reorganisation
          or sale of the business.
        </p>
        <p>
          <strong>Severability.</strong> If any provision is held unenforceable, the rest remains in
          force and the unenforceable provision is modified to the minimum extent necessary.
        </p>
        <p>
          <strong>No waiver.</strong> A failure to enforce a right is not a waiver of it.
        </p>
        <p>
          <strong>Force majeure.</strong> Neither party is liable for failure to perform caused by
          events beyond its reasonable control, excluding payment obligations.
        </p>
        <p>
          <strong>No third-party rights.</strong> No person other than the parties has any right to
          enforce these Terms.
        </p>
      </S>

      <S id="contact" title="How to contact us">
        <p>
          <strong>Cloud Valley LLC</strong>
          <br />
          Commercial registration: 1010637845
          <br />
          Riyadh, Kingdom of Saudi Arabia
        </p>
        <p>
          General and contractual enquiries:{' '}
          <a href="/support/">our support form</a>
          <br />
          Privacy and data protection:{' '}
          <a href="/support/">our support form</a>
        </p>
      </S>
    </LegalLayout>
  )
}

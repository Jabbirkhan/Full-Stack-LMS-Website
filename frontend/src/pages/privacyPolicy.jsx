import {
    FaShieldAlt,
    FaListUl,
    FaCalendarAlt,
    FaDatabase,
    FaCog,
    FaCookieBite,
    FaShareAlt,
    FaLock,
    FaUserCheck,
    FaLink,
    FaChild,
    FaSyncAlt,
    FaEnvelope,
    FaMapMarkerAlt,
    FaCheck,
} from "react-icons/fa";

const PrivacyPolicy = () => {
    return (
        <main className="min-h-screen bg-slate-100/70 px-4 py-8 text-slate-700 sm:px-6 lg:px-8">
            <article className="mx-auto max-w-6xl overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">

                {/* Page Header */}
                <header className="relative overflow-hidden border-b border-slate-200 bg-linear-to-br from-slate-50 via-white to-blue-50 px-6 py-10 sm:px-10 sm:py-12">
                    <div className="absolute -right-16 -top-20 h-64 w-64 rounded-full bg-blue-100/50 blur-3xl" />

                    <div className="relative flex flex-col gap-6 sm:flex-row sm:items-start">
                        <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-[#193653] text-2xl text-white shadow-lg shadow-slate-900/10">
                            <FaShieldAlt />
                        </div>

                        <div className="max-w-3xl">
                            <p className="mb-3 text-xs font-bold uppercase tracking-[0.22em] text-blue-700">
                                Your Privacy Matters
                            </p>

                            <h1 className="font-serif text-3xl font-bold tracking-tight text-[#193653] sm:text-4xl lg:text-5xl">
                                Privacy Policy
                            </h1>

                            <p className="mt-4 max-w-2xl text-sm leading-7 text-slate-600 sm:text-base">
                                This Privacy Policy explains how we collect, use, store,
                                and share information when you visit our website or use
                                our services. We are committed to handling your personal
                                information responsibly and transparently.
                            </p>

                            <div className="mt-5 inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white/80 px-3 py-2 text-xs font-medium text-slate-600">
                                <FaCalendarAlt className="text-blue-700" />
                                Last updated: October 25, 2026
                            </div>
                        </div>
                    </div>
                </header>

                <div className="p-5 sm:p-8 lg:p-10">

                    {/* Table of Contents */}
                    <section className="mb-10 rounded-xl border border-blue-100 bg-blue-50/60 p-5 sm:p-6">
                        <div className="mb-5 flex items-center gap-3">
                            <FaListUl className="text-lg text-[#193653]" />
                            <h2 className="font-serif text-xl font-bold text-[#193653]">
                                Table of Contents
                            </h2>
                        </div>

                        <nav aria-label="Privacy Policy contents">
                            <ol className="grid gap-x-6 gap-y-3 text-sm sm:grid-cols-2 lg:grid-cols-3">
                                <li><a className="hover:text-blue-700 hover:underline" href="#privacy-collection">01. Information We Collect</a></li>
                                <li><a className="hover:text-blue-700 hover:underline" href="#privacy-use">02. How We Use Information</a></li>
                                <li><a className="hover:text-blue-700 hover:underline" href="#privacy-cookies">03. Cookies and Tracking</a></li>
                                <li><a className="hover:text-blue-700 hover:underline" href="#privacy-sharing">04. Information Sharing</a></li>
                                <li><a className="hover:text-blue-700 hover:underline" href="#privacy-security">05. Data Security</a></li>
                                <li><a className="hover:text-blue-700 hover:underline" href="#privacy-rights">06. Your Rights and Choices</a></li>
                                <li><a className="hover:text-blue-700 hover:underline" href="#privacy-third-party">07. Third-Party Services</a></li>
                                <li><a className="hover:text-blue-700 hover:underline" href="#privacy-children">08. Children's Privacy</a></li>
                                <li><a className="hover:text-blue-700 hover:underline" href="#privacy-changes">09. Changes to This Policy</a></li>
                                <li><a className="hover:text-blue-700 hover:underline" href="#privacy-contact">10. Contact Us</a></li>
                            </ol>
                        </nav>
                    </section>

                    {/* Policy Sections */}
                    <div className="grid gap-x-10 gap-y-9 md:grid-cols-2">
                        <div className="space-y-9">

                            <section id="privacy-collection" className="scroll-mt-8">
                                <div className="mb-3 flex items-center gap-3">
                                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-slate-100 text-[#193653]">
                                        <FaDatabase />
                                    </span>
                                    <h2 className="font-serif text-lg font-bold text-[#193653]">
                                        1. Information We Collect
                                    </h2>
                                </div>

                                <p className="text-sm leading-7 text-slate-600">
                                    Depending on how you use our website, we may collect the
                                    following categories of information:
                                </p>

                                <ul className="mt-3 list-disc space-y-2 pl-5 text-sm leading-6 text-slate-600 marker:text-blue-700">
                                    <li>
                                        <strong className="text-slate-800">Personal information:</strong>{" "}
                                        name, email address, phone number, and other details you
                                        voluntarily provide.
                                    </li>
                                    <li>
                                        <strong className="text-slate-800">Account information:</strong>{" "}
                                        login details and profile information associated with
                                        your account.
                                    </li>
                                    <li>
                                        <strong className="text-slate-800">Transaction information:</strong>{" "}
                                        order, booking, or payment-related records, where applicable.
                                        Payment card details may be handled by payment providers.
                                    </li>
                                    <li>
                                        <strong className="text-slate-800">Technical information:</strong>{" "}
                                        IP address, browser type, device information, referring
                                        pages, and website usage data.
                                    </li>
                                    <li>
                                        <strong className="text-slate-800">Communications:</strong>{" "}
                                        messages, feedback, and inquiries you send to us.
                                    </li>
                                </ul>

                                <p className="mt-3 text-sm leading-7 text-slate-600">
                                    The information collected depends on the features you use
                                    and the technologies enabled on the website.
                                </p>
                            </section>

                            <section id="privacy-use" className="scroll-mt-8">
                                <div className="mb-3 flex items-center gap-3">
                                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-slate-100 text-[#193653]">
                                        <FaCog />
                                    </span>
                                    <h2 className="font-serif text-lg font-bold text-[#193653]">
                                        2. How We Use Your Information
                                    </h2>
                                </div>

                                <p className="text-sm leading-7 text-slate-600">
                                    We may use your information for purposes such as:
                                </p>

                                <ul className="mt-3 list-disc space-y-2 pl-5 text-sm leading-6 text-slate-600 marker:text-blue-700">
                                    <li>Providing, operating, and maintaining our services.</li>
                                    <li>Creating and managing user accounts.</li>
                                    <li>Processing orders, bookings, and payments where applicable.</li>
                                    <li>Responding to questions and providing customer support.</li>
                                    <li>Sending service announcements and essential notifications.</li>
                                    <li>Sending marketing communications where permitted and, when required, with your consent.</li>
                                    <li>Monitoring performance, preventing fraud, and improving website security.</li>
                                    <li>Meeting applicable legal and regulatory obligations.</li>
                                </ul>

                                <p className="mt-3 text-sm leading-7 text-slate-600">
                                    We process personal information only where we have an
                                    applicable legal basis, such as consent, contractual
                                    necessity, legitimate interests, or a legal obligation,
                                    as appropriate under applicable law.
                                </p>
                            </section>

                            <section id="privacy-cookies" className="scroll-mt-8">
                                <div className="mb-3 flex items-center gap-3">
                                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-slate-100 text-[#193653]">
                                        <FaCookieBite />
                                    </span>
                                    <h2 className="font-serif text-lg font-bold text-[#193653]">
                                        3. Cookies and Tracking Technologies
                                    </h2>
                                </div>

                                <p className="text-sm leading-7 text-slate-600">
                                    Our website may use cookies, local storage, pixels, and
                                    similar technologies to remember preferences, maintain
                                    sessions, understand website traffic, and support
                                    advertising or analytics.
                                </p>

                                <div className="mt-4 space-y-3">
                                    <div className="rounded-lg border border-slate-200 p-4">
                                        <h3 className="text-sm font-semibold text-[#193653]">
                                            Essential technologies
                                        </h3>
                                        <p className="mt-1 text-sm leading-6 text-slate-600">
                                            These may be necessary for authentication, security,
                                            and core website functionality.
                                        </p>
                                    </div>

                                    <div className="rounded-lg border border-slate-200 p-4">
                                        <h3 className="text-sm font-semibold text-[#193653]">
                                            Analytics and advertising
                                        </h3>
                                        <p className="mt-1 text-sm leading-6 text-slate-600">
                                            Where enabled, these technologies may help measure
                                            traffic, understand visitor behavior, or display
                                            relevant advertisements.
                                        </p>
                                    </div>
                                </div>

                                <p className="mt-3 text-sm leading-7 text-slate-600">
                                    You can manage cookies through your browser settings and
                                    any consent tools provided on our website. Where required
                                    by law, we will request consent before using non-essential
                                    cookies or similar technologies.
                                </p>
                            </section>

                            <section id="privacy-sharing" className="scroll-mt-8">
                                <div className="mb-3 flex items-center gap-3">
                                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-slate-100 text-[#193653]">
                                        <FaShareAlt />
                                    </span>
                                    <h2 className="font-serif text-lg font-bold text-[#193653]">
                                        4. How We Share Your Information
                                    </h2>
                                </div>

                                <p className="text-sm leading-7 text-slate-600">
                                    We do not sell your personal information as part of our
                                    ordinary business practices. We may share information
                                    when necessary with:
                                </p>

                                <ul className="mt-3 list-disc space-y-2 pl-5 text-sm leading-6 text-slate-600 marker:text-blue-700">
                                    <li>
                                        <strong className="text-slate-800">Service providers:</strong>{" "}
                                        hosting, storage, email delivery, analytics, and
                                        technical support providers.
                                    </li>
                                    <li>
                                        <strong className="text-slate-800">Payment providers:</strong>{" "}
                                        payment processors when a transaction requires their services.
                                    </li>
                                    <li>
                                        <strong className="text-slate-800">Advertising partners:</strong>{" "}
                                        advertising services, where enabled, subject to applicable
                                        consent and privacy requirements.
                                    </li>
                                    <li>
                                        <strong className="text-slate-800">Legal authorities:</strong>{" "}
                                        where disclosure is required by law or necessary to
                                        protect rights, safety, and security.
                                    </li>
                                    <li>
                                        <strong className="text-slate-800">Business successors:</strong>{" "}
                                        in connection with a merger, acquisition, or transfer
                                        of business assets, subject to applicable law.
                                    </li>
                                </ul>

                                <p className="mt-3 text-sm leading-7 text-slate-600">
                                    We aim to limit sharing to what is reasonably necessary
                                    for the relevant purpose.
                                </p>
                            </section>

                            <section id="privacy-security" className="scroll-mt-8">
                                <div className="mb-3 flex items-center gap-3">
                                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-slate-100 text-[#193653]">
                                        <FaLock />
                                    </span>
                                    <h2 className="font-serif text-lg font-bold text-[#193653]">
                                        5. Data Security and Retention
                                    </h2>
                                </div>

                                <p className="text-sm leading-7 text-slate-600">
                                    We use reasonable technical, organizational, and
                                    administrative safeguards designed to protect personal
                                    information against unauthorized access, loss, misuse,
                                    alteration, and disclosure. However, no method of
                                    electronic transmission or storage is completely secure.
                                </p>

                                <p className="mt-3 text-sm leading-7 text-slate-600">
                                    We retain personal information only for as long as
                                    reasonably necessary to fulfill the purposes described
                                    in this policy, including providing services, resolving
                                    disputes, maintaining records, and meeting legal
                                    obligations. Retention periods vary depending on the
                                    type of information and the circumstances.
                                </p>
                            </section>
                        </div>

                        <div className="space-y-9">

                            <section id="privacy-rights" className="scroll-mt-8">
                                <div className="mb-3 flex items-center gap-3">
                                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-slate-100 text-[#193653]">
                                        <FaUserCheck />
                                    </span>
                                    <h2 className="font-serif text-lg font-bold text-[#193653]">
                                        6. Your Privacy Rights and Choices
                                    </h2>
                                </div>

                                <p className="text-sm leading-7 text-slate-600">
                                    Depending on your location and applicable law, you may
                                    have the right to:
                                </p>

                                <ul className="mt-3 list-disc space-y-2 pl-5 text-sm leading-6 text-slate-600 marker:text-blue-700">
                                    <li>Request access to the personal information we hold about you.</li>
                                    <li>Request correction of inaccurate or incomplete information.</li>
                                    <li>Request deletion of your personal information, where applicable.</li>
                                    <li>Object to or request restrictions on certain processing activities.</li>
                                    <li>Request a portable copy of eligible information.</li>
                                    <li>Withdraw consent where processing relies on your consent.</li>
                                    <li>Opt out of marketing emails using the unsubscribe option.</li>
                                    <li>Exercise any additional rights available under applicable law.</li>
                                </ul>

                                <p className="mt-3 text-sm leading-7 text-slate-600">
                                    These rights may be subject to legal exceptions and
                                    verification requirements. To submit a request, contact
                                    us using the details at the end of this policy.
                                </p>
                            </section>

                            <section id="privacy-third-party" className="scroll-mt-8">
                                <div className="mb-3 flex items-center gap-3">
                                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-slate-100 text-[#193653]">
                                        <FaLink />
                                    </span>
                                    <h2 className="font-serif text-lg font-bold text-[#193653]">
                                        7. Third-Party Services and External Links
                                    </h2>
                                </div>

                                <p className="text-sm leading-7 text-slate-600">
                                    Our website may link to third-party websites or integrate
                                    external services, including social login providers,
                                    analytics platforms, embedded content, payment processors,
                                    or advertising networks. These third parties may process
                                    information under their own privacy policies and terms.
                                </p>

                                <p className="mt-3 text-sm leading-7 text-slate-600">
                                    We do not control the independent privacy practices of
                                    external websites. We encourage you to review their
                                    policies before providing personal information or
                                    interacting with their services.
                                </p>
                            </section>

                            <section id="privacy-children" className="scroll-mt-8">
                                <div className="mb-3 flex items-center gap-3">
                                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-slate-100 text-[#193653]">
                                        <FaChild />
                                    </span>
                                    <h2 className="font-serif text-lg font-bold text-[#193653]">
                                        8. Children's Privacy
                                    </h2>
                                </div>

                                <p className="text-sm leading-7 text-slate-600">
                                    Our website is not intended for children who are below
                                    the minimum age permitted to use our services under
                                    applicable law. We do not knowingly collect children's
                                    personal information in violation of applicable legal
                                    requirements. If you believe a child has provided
                                    personal information to us unlawfully, please contact
                                    us so that we can assess the request and take appropriate
                                    action.
                                </p>
                            </section>

                            <section id="privacy-international" className="scroll-mt-8">
                                <div className="mb-3 flex items-center gap-3">
                                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-slate-100 text-[#193653]">
                                        <FaShieldAlt />
                                    </span>
                                    <h2 className="font-serif text-lg font-bold text-[#193653]">
                                        9. International Transfers and Policy Changes
                                    </h2>
                                </div>

                                <h3 className="mb-2 text-sm font-semibold text-[#193653]">
                                    International data transfers
                                </h3>

                                <p className="text-sm leading-7 text-slate-600">
                                    Our service providers may process or store information
                                    in countries other than your own. Where required by law,
                                    we will implement appropriate safeguards for international
                                    transfers of personal information.
                                </p>

                                <h3 className="mb-2 mt-5 text-sm font-semibold text-[#193653]">
                                    Changes to this policy
                                </h3>

                                <p className="text-sm leading-7 text-slate-600">
                                    We may update this Privacy Policy to reflect changes in
                                    our services, technology, or legal obligations. We will
                                    publish the revised policy on this page and update the
                                    date above. Where required by law, we will provide
                                    additional notice or request consent for material changes.
                                </p>
                            </section>

                            <section id="privacy-contact" className="scroll-mt-8">
                                <div className="mb-3 flex items-center gap-3">
                                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-slate-100 text-[#193653]">
                                        <FaEnvelope />
                                    </span>
                                    <h2 className="font-serif text-lg font-bold text-[#193653]">
                                        10. Contact Us
                                    </h2>
                                </div>

                                <p className="text-sm leading-7 text-slate-600">
                                    If you have questions about this Privacy Policy, want
                                    to exercise an applicable privacy right, or have concerns
                                    about how your information is handled, contact us:
                                </p>

                                <div className="mt-4 space-y-3 rounded-xl border border-slate-200 bg-slate-50 p-4">
                                    <p className="flex items-center gap-3 break-all text-sm">
                                        <FaEnvelope className="text-blue-700" />
                                        <a
                                            href="mailto:privacy@yourwebsite.com"
                                            className="font-medium text-[#193653] hover:underline"
                                        >
                                            privacy@yourwebsite.com
                                        </a>
                                    </p>

                                    <p className="flex items-center gap-3 text-sm">
                                        <FaMapMarkerAlt className="text-blue-700" />
                                        Your Business Address
                                    </p>
                                </div>
                            </section>
                        </div>
                    </div>

                    {/* Closing Note */}
                    <div className="mt-12 flex flex-col gap-4 rounded-xl border border-blue-100 bg-linear-to-r from-blue-50 to-slate-50 p-5 sm:flex-row sm:items-center sm:p-6">
                        <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#193653] text-lg text-white">
                            <FaShieldAlt />
                        </div>

                        <div>
                            <h2 className="font-serif text-lg font-bold text-[#193653]">
                                Your Privacy, Our Responsibility
                            </h2>
                            <p className="mt-1 text-sm leading-6 text-slate-600">
                                We are committed to handling your information responsibly
                                and being transparent about our privacy practices.
                            </p>
                        </div>
                    </div>
                </div>
            </article>
        </main>
    );
};

export default PrivacyPolicy;
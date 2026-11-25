import {
    FaFileAlt,
    FaListUl,
    FaCalendarAlt,
    FaUser,
    FaCog,
    FaCopyright,
    FaBan,
    FaLink,
    FaShieldAlt,
    FaPowerOff,
    FaSyncAlt,
    FaBalanceScale,
    FaEnvelope,
    FaMapMarkerAlt,
    FaCheck,
} from "react-icons/fa";


const TermsOfServices = () => {
    return (
        <main className="min-h-screen bg-slate-100/70 px-4 py-8 text-slate-700 sm:px-6 lg:px-8">
            <article className="mx-auto max-w-6xl overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">

                {/* Page Header */}
                <header className="relative overflow-hidden border-b border-slate-200 bg-linear-to-br from-slate-50 via-white to-blue-50 px-6 py-10 sm:px-10 sm:py-12">
                    <div className="absolute -right-16 -top-20 h-64 w-64 rounded-full bg-blue-100/50 blur-3xl" />

                    <div className="relative flex flex-col gap-6 sm:flex-row sm:items-start">
                        <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-[#193653] text-2xl text-white shadow-lg shadow-slate-900/10">
                            <FaFileAlt />
                        </div>

                        <div className="max-w-3xl">
                            <p className="mb-3 text-xs font-bold uppercase tracking-[0.22em] text-blue-700">
                                Legal Information
                            </p>

                            <h1 className="font-serif text-3xl font-bold tracking-tight text-[#193653] sm:text-4xl lg:text-5xl">
                                Terms of Service
                            </h1>

                            <p className="mt-4 max-w-2xl text-sm leading-7 text-slate-600 sm:text-base">
                                Please read these Terms of Service carefully before using
                                our website, products, or services. By accessing or using
                                our services, you agree to these terms.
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

                        <nav aria-label="Terms of Service contents">
                            <ol className="grid gap-x-6 gap-y-3 text-sm sm:grid-cols-2 lg:grid-cols-3">
                                <li><a className="hover:text-blue-700 hover:underline" href="#terms-acceptance">01. Acceptance of Terms</a></li>
                                <li><a className="hover:text-blue-700 hover:underline" href="#terms-services">02. Use of Our Services</a></li>
                                <li><a className="hover:text-blue-700 hover:underline" href="#terms-accounts">03. User Accounts</a></li>
                                <li><a className="hover:text-blue-700 hover:underline" href="#terms-property">04. Intellectual Property</a></li>
                                <li><a className="hover:text-blue-700 hover:underline" href="#terms-content">05. User Content</a></li>
                                <li><a className="hover:text-blue-700 hover:underline" href="#terms-prohibited">06. Prohibited Activities</a></li>
                                <li><a className="hover:text-blue-700 hover:underline" href="#terms-third-party">07. Third-Party Services</a></li>
                                <li><a className="hover:text-blue-700 hover:underline" href="#terms-liability">08. Limitation of Liability</a></li>
                                <li><a className="hover:text-blue-700 hover:underline" href="#terms-termination">09. Termination</a></li>
                                <li><a className="hover:text-blue-700 hover:underline" href="#terms-changes">10. Changes to Terms</a></li>
                                <li><a className="hover:text-blue-700 hover:underline" href="#terms-law">11. Governing Law</a></li>
                                <li><a className="hover:text-blue-700 hover:underline" href="#terms-contact">12. Contact Us</a></li>
                            </ol>
                        </nav>
                    </section>

                    {/* Terms Sections */}
                    <div className="grid gap-x-10 gap-y-9 md:grid-cols-2">
                        <div className="space-y-9">

                            <section id="terms-acceptance" className="scroll-mt-8">
                                <div className="mb-3 flex items-center gap-3">
                                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-slate-100 text-[#193653]">
                                        <FaFileAlt />
                                    </span>
                                    <h2 className="font-serif text-lg font-bold text-[#193653]">
                                        1. Acceptance of Terms
                                    </h2>
                                </div>
                                <p className="text-sm leading-7 text-slate-600">
                                    These Terms of Service govern your access to and use of
                                    this website and its services. By visiting the website,
                                    creating an account, or using any available feature, you
                                    agree to comply with these terms and applicable laws.
                                    If you do not agree, please discontinue use of the website.
                                </p>
                            </section>

                            <section id="terms-services" className="scroll-mt-8">
                                <div className="mb-3 flex items-center gap-3">
                                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-slate-100 text-[#193653]">
                                        <FaCog />
                                    </span>
                                    <h2 className="font-serif text-lg font-bold text-[#193653]">
                                        2. Use of Our Services
                                    </h2>
                                </div>
                                <p className="text-sm leading-7 text-slate-600">
                                    You may use our website only for lawful purposes and in
                                    accordance with these terms. You agree not to misuse our
                                    services, interfere with their operation, attempt
                                    unauthorized access, or use the website in a way that
                                    harms other users or our business.
                                </p>
                            </section>

                            <section id="terms-accounts" className="scroll-mt-8">
                                <div className="mb-3 flex items-center gap-3">
                                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-slate-100 text-[#193653]">
                                        <FaUser />
                                    </span>
                                    <h2 className="font-serif text-lg font-bold text-[#193653]">
                                        3. User Accounts
                                    </h2>
                                </div>
                                <p className="text-sm leading-7 text-slate-600">
                                    Some features may require an account. You are responsible
                                    for providing accurate information, maintaining the
                                    confidentiality of your login credentials, and activities
                                    performed through your account. Notify us promptly if you
                                    suspect unauthorized access. We may restrict accounts
                                    where reasonably necessary to protect our services or
                                    comply with applicable law.
                                </p>
                            </section>

                            <section id="terms-property" className="scroll-mt-8">
                                <div className="mb-3 flex items-center gap-3">
                                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-slate-100 text-[#193653]">
                                        <FaCopyright />
                                    </span>
                                    <h2 className="font-serif text-lg font-bold text-[#193653]">
                                        4. Intellectual Property
                                    </h2>
                                </div>
                                <p className="text-sm leading-7 text-slate-600">
                                    Unless otherwise stated, the website's original text,
                                    design, branding, graphics, and other materials are owned
                                    by us or used under license and are protected by applicable
                                    intellectual property laws. You may not reproduce,
                                    distribute, modify, or commercially exploit protected
                                    materials without the required permission. Third-party
                                    trademarks remain the property of their respective owners.
                                </p>
                            </section>

                            <section id="terms-content" className="scroll-mt-8">
                                <div className="mb-3 flex items-center gap-3">
                                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-slate-100 text-[#193653]">
                                        <FaFileAlt />
                                    </span>
                                    <h2 className="font-serif text-lg font-bold text-[#193653]">
                                        5. User Content
                                    </h2>
                                </div>
                                <p className="text-sm leading-7 text-slate-600">
                                    You retain any rights you hold in content you submit.
                                    By submitting content, you grant us permission to host,
                                    store, reproduce, and display it as reasonably necessary
                                    to operate, maintain, and provide the services. You
                                    represent that you have the rights needed to submit the
                                    content and that it does not unlawfully infringe another
                                    person's rights. We may remove content that violates
                                    these terms or applicable law.
                                </p>
                            </section>

                            <section id="terms-prohibited" className="scroll-mt-8">
                                <div className="mb-3 flex items-center gap-3">
                                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-slate-100 text-[#193653]">
                                        <FaBan />
                                    </span>
                                    <h2 className="font-serif text-lg font-bold text-[#193653]">
                                        6. Prohibited Activities
                                    </h2>
                                </div>
                                <p className="text-sm leading-7 text-slate-600">
                                    You must not use our services to engage in fraud,
                                    harassment, unlawful conduct, spam, malware distribution,
                                    unauthorized data collection, security testing without
                                    permission, or attempts to disrupt or overload our
                                    systems. You must not circumvent access controls or
                                    interfere with other users' access to the website.
                                </p>
                            </section>
                        </div>

                        <div className="space-y-9">

                            <section id="terms-third-party" className="scroll-mt-8">
                                <div className="mb-3 flex items-center gap-3">
                                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-slate-100 text-[#193653]">
                                        <FaLink />
                                    </span>
                                    <h2 className="font-serif text-lg font-bold text-[#193653]">
                                        7. Third-Party Services
                                    </h2>
                                </div>
                                <p className="text-sm leading-7 text-slate-600">
                                    Our website may use or link to third-party services,
                                    platforms, payment providers, analytics tools, or external
                                    websites. Those services operate under their own terms and
                                    privacy policies. We are not responsible for third-party
                                    content, availability, or practices to the extent
                                    permitted by applicable law.
                                </p>
                            </section>

                            <section id="terms-liability" className="scroll-mt-8">
                                <div className="mb-3 flex items-center gap-3">
                                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-slate-100 text-[#193653]">
                                        <FaShieldAlt />
                                    </span>
                                    <h2 className="font-serif text-lg font-bold text-[#193653]">
                                        8. Limitation of Liability
                                    </h2>
                                </div>
                                <p className="text-sm leading-7 text-slate-600">
                                    We strive to provide reliable services, but we do not
                                    guarantee uninterrupted, error-free, or always-secure
                                    operation. To the maximum extent permitted by law, we are
                                    not liable for indirect, incidental, special, or
                                    consequential damages arising from your use of the website.
                                    Nothing in these terms excludes liability that cannot
                                    legally be excluded or limited.
                                </p>
                            </section>

                            <section id="terms-termination" className="scroll-mt-8">
                                <div className="mb-3 flex items-center gap-3">
                                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-slate-100 text-[#193653]">
                                        <FaPowerOff />
                                    </span>
                                    <h2 className="font-serif text-lg font-bold text-[#193653]">
                                        9. Termination
                                    </h2>
                                </div>
                                <p className="text-sm leading-7 text-slate-600">
                                    We may suspend or terminate access to our services where
                                    reasonably necessary, including for violations of these
                                    terms, security risks, unlawful activity, or operational
                                    requirements, subject to applicable law. You may stop
                                    using the website at any time. Provisions that by their
                                    nature should continue after termination will remain
                                    effective.
                                </p>
                            </section>

                            <section id="terms-changes" className="scroll-mt-8">
                                <div className="mb-3 flex items-center gap-3">
                                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-slate-100 text-[#193653]">
                                        <FaSyncAlt />
                                    </span>
                                    <h2 className="font-serif text-lg font-bold text-[#193653]">
                                        10. Changes to These Terms
                                    </h2>
                                </div>
                                <p className="text-sm leading-7 text-slate-600">
                                    We may revise these terms to reflect changes to our
                                    services, business practices, or legal obligations. Updated
                                    terms will be published on this page with a revised
                                    effective or updated date. Where required by law, we will
                                    provide additional notice or obtain consent. Your continued
                                    use after changes take effect indicates acceptance where
                                    legally permitted.
                                </p>
                            </section>

                            <section id="terms-law" className="scroll-mt-8">
                                <div className="mb-3 flex items-center gap-3">
                                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-slate-100 text-[#193653]">
                                        <FaBalanceScale />
                                    </span>
                                    <h2 className="font-serif text-lg font-bold text-[#193653]">
                                        11. Governing Law
                                    </h2>
                                </div>
                                <p className="text-sm leading-7 text-slate-600">
                                    These terms are governed by the laws applicable to the
                                    jurisdiction in which our business operates, without
                                    disregarding any mandatory consumer protections that apply
                                    to you. Any disputes will be handled by the competent
                                    courts or dispute-resolution bodies under applicable law.
                                    Replace this general wording with the specific jurisdiction
                                    and dispute provisions relevant to your business.
                                </p>
                            </section>

                            <section id="terms-contact" className="scroll-mt-8">
                                <div className="mb-3 flex items-center gap-3">
                                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-slate-100 text-[#193653]">
                                        <FaEnvelope />
                                    </span>
                                    <h2 className="font-serif text-lg font-bold text-[#193653]">
                                        12. Contact Us
                                    </h2>
                                </div>
                                <p className="text-sm leading-7 text-slate-600">
                                    If you have questions about these Terms of Service, contact
                                    us using the details below.
                                </p>

                                <div className="mt-4 space-y-3 rounded-xl border border-slate-200 bg-slate-50 p-4">
                                    <p className="flex items-center gap-3 break-all text-sm">
                                        <FaEnvelope className="text-blue-700" />
                                        <a
                                            href="mailto:support@yourwebsite.com"
                                            className="font-medium text-[#193653] hover:underline"
                                        >
                                            support@yourwebsite.com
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
                            <FaCheck />
                        </div>
                        <div>
                            <h2 className="font-serif text-lg font-bold text-[#193653]">
                                Thank you for using our services
                            </h2>
                            <p className="mt-1 text-sm leading-6 text-slate-600">
                                We appreciate your trust and are committed to providing a
                                responsible, transparent, and reliable online experience.
                            </p>
                        </div>
                    </div>
                </div>
            </article>
        </main>
    )
}

export default TermsOfServices

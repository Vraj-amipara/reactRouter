import React from 'react'

export default function Contact() {
    return (
        <section className="relative overflow-hidden bg-white px-4 py-16 text-black sm:px-6 lg:px-8">
            <div className="pointer-events-none absolute -left-20 top-10 h-72 w-72 rounded-full bg-orange-200/60 blur-3xl" />
            <div className="pointer-events-none absolute -right-10 bottom-0 h-72 w-72 rounded-full bg-sky-200/60 blur-3xl" />

            <div className="mx-auto grid w-full max-w-6xl grid-cols-1 gap-8 lg:grid-cols-2" style={{ fontFamily: '"Space Grotesk", "Segoe UI", sans-serif' }}>
                <div className="rounded-3xl border border-slate-200 bg-white/90 p-8 text-slate-900 backdrop-blur-xl shadow-2xl">
                    <p className="mb-3 inline-flex items-center rounded-full border border-orange-300/50 bg-orange-100 px-3 py-1 text-xs font-semibold uppercase tracking-[0.2em] text-orange-700">
                        Contact
                    </p>
                    <h1 className="text-4xl font-semibold leading-tight sm:text-5xl">
                        Let&apos;s build something that feels premium
                    </h1>
                    <p className="mt-4 max-w-md text-base text-slate-600">
                        Share your idea, goals, and timeline. I&apos;ll reply with a clear next step and cost-friendly plan.
                    </p>

                    <div className="mt-10 space-y-4 rounded-2xl border border-slate-200 bg-slate-50 p-5">
                        <div className="flex items-start gap-3">
                            <span className="mt-1 inline-block h-2.5 w-2.5 rounded-full bg-orange-400" />
                            <div>
                                <p className="text-sm font-medium text-slate-900">Studio Address</p>
                                <p className="text-sm text-slate-600">Shivay height vastu circle abrama rode mota varachha</p>
                            </div>
                        </div>
                        <div className="h-px w-full bg-slate-200" />
                        <div className="flex items-start gap-3">
                            <span className="mt-1 inline-block h-2.5 w-2.5 rounded-full bg-cyan-300" />
                            <div>
                                <p className="text-sm font-medium text-slate-900">Phone</p>
                                <p className="text-sm text-slate-600">+91 7990837895</p>
                            </div>
                        </div>
                        <div className="h-px w-full bg-slate-200" />
                        <div className="flex items-start gap-3">
                            <span className="mt-1 inline-block h-2.5 w-2.5 rounded-full bg-amber-300" />
                            <div>
                                <p className="text-sm font-medium text-slate-900">Email</p>
                                <p className="text-sm text-slate-600">kishan.transcode@gmial.com</p>
                            </div>
                        </div>
                    </div>
                </div>

                <form className="rounded-3xl border border-slate-200 bg-white p-7 text-black shadow-2xl backdrop-blur-xl sm:p-8">
                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                        <div className="sm:col-span-2">
                            <label htmlFor="name" className="mb-2 block text-sm font-semibold text-slate-800">
                                Full Name
                            </label>
                            <input
                                type="text"
                                name="name"
                                id="name"
                                placeholder="John Carter"
                                className="w-full border-b border-slate-300 bg-transparent px-1 py-3 text-slate-900 outline-none transition duration-200 placeholder:text-slate-400 focus:border-orange-400"
                            />
                        </div>

                        <div className="sm:col-span-1">
                            <label htmlFor="email" className="mb-2 block text-sm font-semibold text-slate-800">
                                Email
                            </label>
                            <input
                                type="email"
                                name="email"
                                id="email"
                                placeholder="john@email.com"
                                className="w-full border-b border-slate-300 bg-transparent px-1 py-3 text-slate-900 outline-none transition duration-200 placeholder:text-slate-400 focus:border-orange-400"
                            />
                        </div>

                        <div className="sm:col-span-1">
                            <label htmlFor="tel" className="mb-2 block text-sm font-semibold text-slate-800">
                                Phone
                            </label>
                            <input
                                type="tel"
                                name="tel"
                                id="tel"
                                placeholder="+44 1234567890"
                                className="w-full border-b border-slate-300 bg-transparent px-1 py-3 text-slate-900 outline-none transition duration-200 placeholder:text-slate-400 focus:border-orange-400"
                            />
                        </div>

                        <div className="sm:col-span-2">
                            <label htmlFor="message" className="mb-2 block text-sm font-semibold text-slate-800">
                                Message
                            </label>
                            <textarea
                                name="message"
                                id="message"
                                rows="4"
                                placeholder="Tell me about your project..."
                                className="w-full resize-none border-b border-slate-300 bg-transparent px-1 py-3 text-slate-900 outline-none transition duration-200 placeholder:text-slate-400 focus:border-orange-400"
                            />
                        </div>
                    </div>

                    <button
                        type="submit"
                        className="mt-6 inline-flex items-center justify-center rounded-xl bg-gradient-to-r from-orange-600 to-orange-500 px-7 py-3 text-sm font-semibold text-white shadow-lg shadow-orange-500/30 transition duration-200 hover:-translate-y-0.5 hover:from-orange-500 hover:to-orange-400 active:scale-95"
                    >
                        Send Message
                    </button>
                </form>
            </div>
        </section>
    );
}

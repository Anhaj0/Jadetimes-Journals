import React from 'react';

export default function PrivacyPolicy() {
    return (
        <div className="prose max-w-none text-gray-700">
            <h1 className="text-3xl font-normal text-gray-900 mb-8 uppercase tracking-wide">Privacy Policy</h1>

            <section className="mb-8">
                <h2 className="text-xl font-semibold text-gray-900 mb-3">We are Frontiers</h2>
                <p className="mb-4">
                    Frontiers is the 3rd most-cited and 6th largest research publisher. We publish groundbreaking discoveries by the world's top experts.
                    Our mission is to make science open - so that scientists can collaborate better and innovate faster to deliver the solutions that enable healthy lives on a healthy planet.
                </p>
                <p>
                    Our headquarters are based in Lausanne, Switzerland, with 17 other country locations across Europe, North America, and Asia.
                </p>
            </section>

            <section className="mb-8">
                <h2 className="text-xl font-semibold text-gray-900 mb-3">We publish more than 200 journals</h2>
                <p className="mb-4">
                    Our community-led journals span more than 1,500 academic fields and are driven and peer-reviewed by active researchers. As a gold open access publisher, all articles published by Frontiers are immediately and permanently accessible online free of charge.
                </p>
                <p>
                    We also help <a href="#" className="text-blue-600 hover:underline">our publishing partners</a> - operate and distribute their journals on websites we build for them. When you interact with the websites or journals of our publishing partners, the owner of the relevant journal is responsible for any personal data processed in that context.
                </p>
            </section>

            <section className="mb-8">
                <h2 className="text-xl font-semibold text-gray-900 mb-3">We welcome talented researchers to our community</h2>
                <p>
                    We keep an eye on the latest research and on the activities of both established and up-and-coming experts in their fields. We compile publicly available information about the worldwide scientific publishing communities. If we see an opportunity to cooperate with you in your areas of expertise, we may invite you to publish with us, or to act as a reviewer or editor for one of our journals.
                </p>
            </section>

            <section className="mb-8">
                <h2 className="text-xl font-semibold text-gray-900 mb-3">Be part of the publishing revolution</h2>
                <p>
                    We place researchers at the center of everything we do, and our platforms are designed with you in mind. Through our website, you can access all the articles we have published, submit your manuscripts for review and publication, or work with us as a reviewer or as an editor. You can also join Loop, our open science research network or subscribe to our newsletters and other services.
                </p>
            </section>

            <section className="mb-8">
                <h2 className="text-xl font-semibold text-gray-900 mb-3">To provide you with our services we use personal information. In our privacy policy, we explain:</h2>
                <ul className="list-disc pl-5 space-y-1">
                    <li>what personal data we collect and when we collect it</li>
                    <li><span className="underline">In a few words</span>: we collect personal data about you when you use our services, in particular when you:
                        <ul className="list-circle pl-5 mt-1">
                            <li>browse our websites</li>
                        </ul>
                    </li>
                </ul>
            </section>
        </div>
    );
}

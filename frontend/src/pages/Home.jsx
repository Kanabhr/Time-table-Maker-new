import React from "react";

export default function Home() {
    return (
        <div className="text-center space-y-6 py-8 px-4">
            <h1 className="text-3xl font-bold underline text-white">
                This is home page
            </h1>
            <p className="text-lg text-gray-300 max-w-2xl mx-auto">
                Welcome to the Home Page of our application. This is where you can find the latest updates and features.
            </p>
            <h2 className="text-xl font-semibold text-white max-w-2xl mx-auto">With the help of our dedicated team, we aim to provide the best user experience.
            </h2>

            <h1 className="text-2xl font-bold text-white">From this application, you can expect the following features:</h1>
            <ul className="list-disc list-inside text-left max-w-2xl mx-auto text-gray-300 space-y-2">
                <li>Create and manage your timetable effortlessly.</li>
                <li>Access to a variety of courses and classes.</li>
                <li>Interactive and user-friendly interface.</li>
                <li>Regular updates and new features based on user feedback.</li>
            </ul>
            <p className="text-lg text-gray-300 max-w-2xl mx-auto">
                We are committed to continuously improving our application to meet your needs. Stay tuned for more exciting features and updates!
            </p>
        </div>
    )
}

import React from 'react'

const StatsSection = () => {

    const stats = [
        {
            value: "50k+",
            label: "Active Students",
        },
        {
            value: "1k+",
            label: "Expert Courses",
        },
        {
            value: "450+",
            label: "Global Mentors",
        },
        {
            value: "99%",
            label: "Success Rate",
        },
    ];

    return (
        <section className="bg-primary-600 px-4 py-16 text-white sm:py-20 mb-10">
            <div className="mx-auto grid max-w-7xl grid-cols-2 gap-8 md:grid-cols-4">
                {stats.map((stat) => (
                    <div key={stat.label} className="text-center">
                        <p className="text-4xl font-extrabold sm:text-5xl">
                            {stat.value}
                        </p>

                        <p className="mt-2 text-xs font-bold uppercase tracking-widest text-primary-100 sm:text-sm">
                            {stat.label}
                        </p>
                    </div>
                ))}
            </div>
        </section>
    );
};

export default StatsSection
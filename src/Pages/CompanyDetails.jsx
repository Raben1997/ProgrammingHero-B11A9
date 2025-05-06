import React, { useEffect } from 'react';
import { Link, useLoaderData, useParams } from 'react-router';




const CompanyDetails = () => {

    const data = useLoaderData();
    const { id } = useParams();
    const company = data.find(companyData => companyData.id === id);
    const { name, logo, location: companylocation, jobs } = company;
    useEffect(() => {
        document.title = "Company Details";
    }, []);
    return (
        <>
            <div className='py-8 md:py-12 lg:py-16 xl:py-20 bg-base-200'>
                <div className='container-box'>
                    <div className='max-w-2xl mx-auto bg-base-200 p-6 md:p-10 rounded-2xl'>
                        <img className='w-[120px] h-[120px] object-cover mb-4 border border-base-100 rounded-lg' src={logo} alt="" />
                        <h3 className='pb-1 md:pb-2 lg:pb-3'>Name : {name}</h3>
                        <p className='pb-2'>Address : {companylocation}</p>
                        <h3 className='mt-5 pb-1 md:pb-2 lg:pb-3'>Jobs</h3>
                        <div className='grid grid-cols-1 gap-5'>
                            {
                                jobs.map((job, index) =>
                                    <div key={job.id} className='border border-primary rounded-lg overflow-hidden md:flex'>
                                        <img className='w-full h-auto object-cover md:max-w-3xs' src={job.bannerImage} alt="" />
                                        <div className='p-4 md:6 lg:8'>
                                            <h5 className='pb-1 md:pb-2 lg:pb-3'>Job Title : {job.title}</h5>
                                            <p className='pb-2'>Job Description : {job.description}</p>
                                            <p className='pb-2'>Job Type : {job.jobType}</p>
                                            <button onClick={() => document.getElementById(`my_modal_${index}`).showModal()} className='btn1 mt-5'>Job Details</button>
                                            <dialog id={`my_modal_${index}`} className="modal">
                                                <div className="modal-box bg-white">
                                                    <h5 className='pb-1 md:pb-2 lg:pb-3'>Job Title : {job.title}</h5>
                                                    <p className='pb-2'><b>Job Description</b> : {job.description}</p>
                                                    <p className='pb-2'><b>Job Type</b> : {job.jobType}</p>
                                                    <p className='pb-2'><b>Job Location</b> : {job.location}</p>
                                                    <p className='pb-2'><b>Job Salary</b> : {job.salary}</p>
                                                    <div className='pb-2'><b className='pb-2 inline-block'>Requirements</b> :
                                                        <ul className='pb-5'>
                                                            {job.requirements.map((requirement, index) => <li key={index} className='pl-5'>{index + 1}. {requirement}</li>)}
                                                        </ul>
                                                    </div>
                                                    <div className="modal-action">
                                                        <Link target='_blank' to={`${company.website}`} className="btn1">Apply Now</Link>
                                                        <form method="dialog">
                                                            <button className="btn2">Close</button>
                                                        </form>
                                                    </div>
                                                </div>
                                            </dialog>
                                        </div>
                                    </div>
                                )
                            }
                        </div>
                    </div>
                </div>
            </div>
        </>
    );
};

export default CompanyDetails;
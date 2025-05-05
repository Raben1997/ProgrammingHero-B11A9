import React, { Suspense, use, useState } from 'react';
import SingleCompany from '../SingleCompany/SingleCompany';
import Loading from '../Loading/Loading';


const promise = fetch('companyData.json').then(res => res.json());



const TopCompanies = () => {

    const [showAll, setShowAll] = useState(false);
    const companiesData = use(promise);
    const companies = showAll ? companiesData : companiesData.slice(0, 8);


    return (
        <div className='py-8 md:py-12 lg:py-16 xl:py-20 bg-base-200'>
            <div className='container-box'>
                <h2 className='pb-4 md:pb-6 lg:pb-8 text-center'>Top companies</h2>
                <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-x-5 gap-y-20 mt-20'>
                    <Suspense fallback={<Loading></Loading>}>
                        {
                            companies.map(company => <SingleCompany key={company.id} company={company}></SingleCompany>)
                        }
                    </Suspense>
                </div>
                <div className='text-center mt-4 md:mt-6 lg:mt-8'>
                    {
                        showAll ? <button className='btn1' onClick={() => setShowAll(!showAll)}>Show Less</button> : <button className='btn1' onClick={() => setShowAll(!showAll)}>Show More</button>
                    }
                </div>
            </div>
        </div>
    );
};

export default TopCompanies;
import React from 'react'
import { Link } from 'react-router-dom';
import LogoFullLight from '../../assets/Logo/Logo-Full-Light.png'
import FooterCard from './FooterCard';
import { FooterLink1, FooterLink2 } from '../../data/footer-links';
import { PiFacebookLogoFill, PiGoogleLogoFill } from "react-icons/pi";
import { FaTwitter } from "react-icons/fa";
import { RiYoutubeFill } from "react-icons/ri";
import Divider from './Divider';

function Footer() {
    return (
        <div className='bg-richblack-800 border-t border-t-richblack-600 py-12'>

            <div className='md:max-w-maxContent w-11/12 mx-auto flex flex-col gap-5'>
                {/* Main Part */}
                <div className='flex lg:flex-row flex-col justify-between h-full'>
                    {/* Section 1 */}
                    <div className='w-full flex sm:justify-evenly flex-wrap'>

                        {/* Card 1 */}
                        <div className='max-lg:flex-1 max-sm:basis-1/2'>
                            <img src={LogoFullLight} alt="Logo" 
                                className=' w-10/12 mb-5'
                            />

                            <FooterCard 
                                heading={FooterLink1[0].title}
                                subHeadings={FooterLink1[0].links}
                            />

                            {/* Socials */}
                            <div className='flex gap-2 text-2xl text-richblack-400'>
                                <Link to={'/facebook'}>
                                    <PiFacebookLogoFill />
                                </Link>
                                
                                <Link to={'/google'}>
                                    <PiGoogleLogoFill />
                                </Link>
                                
                                <Link to={'/twitter'}>
                                    <FaTwitter />
                                </Link>
                                
                                <Link to={'/youtube'}>
                                    <RiYoutubeFill />
                                </Link>
                            </div>
                        </div>

                        {/* Card 2 */}
                        <div className='max-lg:flex-1 max-sm:basis-1/2'>
                            <FooterCard 
                                heading={FooterLink1[1].title}
                                subHeadings={FooterLink1[1].links}
                            />

                            <FooterCard 
                                heading={FooterLink1[2].title}
                                subHeadings={FooterLink1[2].links}
                            />
                        </div>

                        {/* Card 3 */}
                        <div className='max-lg:flex-1 max-sm:basis-1/2 flex flex-row sm:flex-col'>
                            <div className='max-lg:flex-1 max-sm:basis-1/2'>
                                <FooterCard 
                                    heading={FooterLink1[3].title}
                                    subHeadings={FooterLink1[3].links}
                                />
                            </div>

                            <div className='max-lg:flex-1 max-sm:basis-1/2'>
                                <FooterCard 
                                    heading={FooterLink1[4].title}
                                    subHeadings={FooterLink1[4].links}
                                />
                            </div>
                            
                        </div>
                    </div>

                    {/* Divider */}
                    <div className='hidden lg:block'>
                        <Divider height={'h-[538px]'} width={'w-[1px]'} color={'bg-richblack-700'}/>
                    </div>

                    {/* Section 2 */}
                    <div className='w-full flex sm:justify-evenly flex-wrap'>

                        <div className='max-lg:flex-1 max-sm:basis-1/2'>
                            <FooterCard 
                                heading={FooterLink2[0].title}
                                subHeadings={FooterLink2[0].links}
                            />
                        </div>
                            
                        <div className='max-lg:flex-1 max-sm:basis-1/2'>
                            <FooterCard 
                                heading={FooterLink2[1].title}
                                subHeadings={FooterLink2[1].links}
                            />
                        </div>
                        
                        <div className='max-lg:flex-1 max-sm:basis-1/2'>
                            <FooterCard 
                                heading={FooterLink2[2].title}
                                subHeadings={FooterLink2[2].links}
                            />
                        </div>
                        
                    </div>
                </div>

                {/* divider */}
                <Divider height={'h-[1px]'} width={'w-full'} color={'bg-richblack-700'}/>
                
                {/* Copyrights */}
                <div className='flex lg:flex-row flex-col justify-between items-center 
                lg:gap-0 gap-3 font-medium text-sm text-richblack-300'>
                    {/* Policy Section */}
                    <div className='flex items-center gap-2'>
                        <Link>
                            Privacy Policy
                        </Link>

                        <Divider height={'h-[12px]'} width={'w-[1px]'} color={'bg-richblack-700'}/>
                        
                        <Link>
                            Cookie Policy
                        </Link>

                        <Divider height={'h-[12px]'} width={'w-[1px]'} color={'bg-richblack-700'}/>

                        <Link>
                            Terms & Conditions
                        </Link>
                    </div>

                    {/* Copyright */}
                    <div>
                        Made with ♥ Harish Ghorui © 2024 Studynotion
                    </div>
                </div>
            </div>

        </div>
    )
}

export default Footer
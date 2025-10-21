import React from 'react'
import { useGSAP } from '@gsap/react'

const Features = () => {
    useGSAP(() => {
        

    }, [])
  return (
    <section className="h-full common-padding bg-zinc relative overflow hidden">
        <div className="screen-max-width">
            <div className="mb-12 w-full">
                <h1 className="section-heading" id="features_title">
                    Explore the full story.
                </h1>
            </div>
        </div>
    </section>
  )
}

export default Features
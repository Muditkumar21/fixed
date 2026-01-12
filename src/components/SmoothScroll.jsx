import { useEffect } from 'react'
import Lenis from 'lenis'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const SmoothScroll = () => {
    useEffect(() => {
        // Initialize Lenis with optimized settings for both mobile and desktop
        const lenis = new Lenis({
            duration: 1.2,
            easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
            smooth: true,
            smoothTouch: true,
        })

        // Sync Lenis scroll with GSAP ScrollTrigger
        lenis.on('scroll', ScrollTrigger.update)

        // Add Lenis to GSAP ticker for smooth animation loop
        const update = (time) => {
            lenis.raf(time * 1000)
        }

        gsap.ticker.add(update)

        // Disable lag smoothing to prevent jitter
        gsap.ticker.lagSmoothing(0)

        // Cleanup on unmount
        return () => {
            lenis.destroy()
            gsap.ticker.remove(update)
        }
    }, [])

    return null
}

export default SmoothScroll
"use client";

import React, { useEffect, useRef, useState } from "react";
import "./ScrollReveal.css";

/**
 * ScrollReveal Component
 * Wraps elements to trigger smooth, premium scroll animations when entering/exiting the viewport.
 */
export default function ScrollReveal({
    children,
    variant = "fade-up",
    delay = 0,
    duration = 800,
    threshold = 0.1,
    rootMargin = "0px 0px -80px 0px",
    className = "",
    style = {},
    tag: Tag = "div",
    ...rest
}) {
    const [isVisible, setIsVisible] = useState(false);
    const elementRef = useRef(null);

    useEffect(() => {
        const currentElement = elementRef.current;
        if (!currentElement) return;

        const observer = new IntersectionObserver(
            ([entry]) => {
                // Set visibility status based on intersection status
                setIsVisible(entry.isIntersecting);
            },
            {
                threshold,
                rootMargin,
            }
        );

        observer.observe(currentElement);

        return () => {
            if (currentElement) {
                observer.unobserve(currentElement);
            }
        };
    }, [threshold, rootMargin]);

    const combinedStyle = {
        ...style,
        transitionDuration: `${duration}ms`,
        transitionDelay: `${delay}ms`,
    };

    return (
        <Tag
            ref={elementRef}
            className={`reveal-element reveal-${variant} ${isVisible ? "reveal-visible" : ""} ${className}`}
            style={combinedStyle}
            {...rest}
        >
            {children}
        </Tag>
    );
}

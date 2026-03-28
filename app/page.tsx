"use client";

import styled from "styled-components";
import { useState } from "react";
import Link from "next/link";

const StyledWrapper = styled.div`
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    min-height: 100vh;
    background-color: #457b9d;
`;

const StyledCard = styled.div`
    background-color: #1d3557;
    border: 2px solid #a8dadc;
    border-radius: 16px;
    padding: 3rem;
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 1rem;
    width: 500px;
`;

const StyledTitle = styled.h1`
    font-size: 2.5rem;
    color: white;
    font-weight: bold;
    margin-bottom: 0.5rem;
`;

const StyledSubtitle = styled.p`
    color: #a8dadc;
    font-size: 1.1rem;
`;

const StyledInput = styled.input`
    padding: 0.75rem 1.5rem;
    font-size: 1rem;
    border: 2px solid #a8dadc;
    border-radius: 8px;
    width: 100%;
    outline: none;
    background-color: #457b9d;
    color: white;
`;

const StyledButton = styled(Link)`
    padding: 0.75rem 1.5rem;
    font-size: 1rem;
    background-color: #457b9d;
    color: white;
    border-radius: 8px;
    text-decoration: none;
    font-weight: bold;
    border: 2px solid #a8dadc;
    width: 100%;
    text-align: center;
`;

export default function Home() {
    const [city, setCity] = useState("");

    return (
        <StyledWrapper>
            <StyledCard>
                <StyledTitle>Weather Forecast</StyledTitle>
                <StyledSubtitle>Enter a city name to for the 15-day forecast!!!</StyledSubtitle>
                <StyledInput
                    type="text"
                    value={city}
                    placeholder="Where do you want to explore!"
                    onChange={(e) => setCity(e.target.value)}
                />
                <StyledButton href={`/${city}`}>Gimme it!</StyledButton>
            </StyledCard>
        </StyledWrapper>
    );
}
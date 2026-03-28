import styled from "styled-components";
import { Weather } from "@/app/interfaces/weather";

const StyledWrapper = styled.div`
    display: flex;
    flex-direction: column;
    padding: 1.5rem;
    margin: 0.5rem;
    width: 200px;
    border-radius: 12px;
    background-color: #1d3557;
    color: white;
    border: 2px solid #a8dadc;
`;

const StyledHeader = styled.h2`
    font-size: 1rem;
    color: #a8dadc;
    margin-bottom: 0.5rem;
`;

const StyledText = styled.p`
    font-size: 1.3rem;
    font-weight: bold;
    color: white;
    margin: 0.3rem 0;
`;

const StyledP = styled.p`
    font-size: 0.85rem;
    color: #a8dadc;
    margin: 0.2rem 0;
`;

function formatDate(dateStr: string) {
    const date = new Date(dateStr);
    return date.toLocaleDateString("en-US");
}

export default function WeatherCard(props: Weather) {
    return (
        <StyledWrapper>
            <StyledHeader>{formatDate(props.datetime)}</StyledHeader>
            <StyledText>{props.tempmin}° - {props.tempmax}°C</StyledText>
            <StyledP>Conditions: {props.conditions}</StyledP>
            <StyledP>Humidity: {props.humidity}%</StyledP>
            <StyledP>Wind Speed: {props.windspeed} km/h</StyledP>
            <StyledP>UV Index: {props.uvindex}</StyledP> 
            <StyledP>Description: {props.description}</StyledP>

        </StyledWrapper>
    );
}
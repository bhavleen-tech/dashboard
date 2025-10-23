import React from 'react';

interface CardProps {
    title: string;
    value: number;
    description?: string;
}

const Card: React.FC<CardProps> = ({ title, value, description }) => {
    return (
        <div className="bg-white shadow-md rounded-lg p-4">
            <h2 className="text-xl font-semibold">{title}</h2>
            <p className="text-2xl font-bold">{value}</p>
            {description && <p className="text-gray-600">{description}</p>}
        </div>
    );
};

export default Card;
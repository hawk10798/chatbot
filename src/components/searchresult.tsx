type SearchResultProps = {
    price: string;
    name: string;
    location: string;
};

export const SearchResult = ({ price, name, location }: SearchResultProps) => {
    return (
        <div>
            <h2>Property in {location}</h2>
            <p>Name: {name}</p>
            <p>Price: {price}</p>
        </div>
    );
};
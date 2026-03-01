import { Input, Button } from "@site/designs";

type SearchBarProps = {
    searchQuery: string;
    setSearchQuery: (value: string) => void;
    handleSearch: () => void;
};

export default function SearchBar({
                                      searchQuery,
                                      setSearchQuery,
                                      handleSearch,
                                  }: SearchBarProps) {
    return (
        <div style={{ display: "flex", gap: 10 }}>
            <Input
                id="search-input"
                placeholder="Search tasks..."
                value={searchQuery}
                fullWidth
                onChange={(e: any) => setSearchQuery(e.target.value)}
                onKeyDown={(e: any) => {
                    if (e.key === "Enter") handleSearch();
                }}
            />

            <Button
                disabled={!searchQuery.trim()}
                onClick={handleSearch}
            >
                Search
            </Button>
        </div>
    );
}

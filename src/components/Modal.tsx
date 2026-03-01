import React from "react";
import { Modal as DSModal, Input, Button } from "@site/designs";

type AppModalProps = {
    title: string;
    isOpen: boolean;
    onClose: () => void;
    onSubmit: (value: string) => void;
    defaultValue?: string;
};

export default function AppModal({
                                     title,
                                     isOpen,
                                     onClose,
                                     onSubmit,
                                     defaultValue = "",
                                 }: AppModalProps) {
    const [value, setValue] = React.useState(defaultValue);

    React.useEffect(() => setValue(defaultValue), [defaultValue]);

    return (
        <DSModal

            isOpen={isOpen}
            setIsOpen={(open: boolean) => {

                if (!open) onClose();
            }}
            title={title}
        >
            <Input
                id="task-input"
                placeholder="Write your task..."
                value={value}
                onChange={(e: any) => setValue(e.target.value)}
                onKeyDown={(e: any) => {
                    if (e.key === "Enter" && value.trim()) onSubmit(value);
                }}
                fullWidth
            />

            <div style={{ marginTop: 16, display: "flex", gap: 10, justifyContent: "flex-end" }}>
                <Button onClick={() => onSubmit(value)} disabled={!value.trim()}>
                    Save
                </Button>
                <Button variant="secondary" onClick={onClose}>
                    Cancel
                </Button>
            </div>
        </DSModal>
    );
}

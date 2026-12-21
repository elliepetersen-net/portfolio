import React, { useEffect, useRef, useState } from "react";
import { Button, Grid, Image } from "@ellie/ui";
export function PhotoGallery() {
    const [photo, setPhoto] = useState(null),
        dialog = useRef(null),
        trigger = useRef(null);
    useEffect(() => {
        if (photo && !dialog.current.open) dialog.current.showModal();
    }, [photo]);
    const close = () => dialog.current.close();
    return (
        <>
            <Grid variant="photography">
                {Array.from({ length: 10 }, (_, i) => (
                    <button
                        key={i}
                        data-photo={`/assets/photo${i + 1}.webp`}
                        aria-label={`Enlarge photograph ${i + 1}`}
                        onClick={(e) => {
                            trigger.current = e.currentTarget;
                            setPhoto(e.currentTarget.dataset.photo);
                        }}
                    >
                        <Image
                            src={`/assets/photo${i + 1}.webp`}
                            alt="Photograph by Ellie Petersen"
                        />
                    </button>
                ))}
            </Grid>
            <dialog
                ref={dialog}
                className="dialog"
                onClose={() => {
                    setPhoto(null);
                    trigger.current?.focus();
                }}
                onClick={(e) => {
                    if (e.target === dialog.current) close();
                }}
            >
                <Button aria-label="Close photo" onClick={close}>
                    Close
                </Button>
                {photo && (
                    <Image
                        src={photo}
                        alt="Enlarged photograph by Ellie Petersen"
                    />
                )}
            </dialog>
        </>
    );
}

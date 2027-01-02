import { useCallback, useEffect } from 'react';
// Makes the phone's Back button (or swipe-back) close the photo viewer
// instead of leaving the site.
//
//  markOpen()     -> call right when the viewer opens
//  requestClose() -> use for the X button / Esc / backdrop click
export function useLightboxHistory(isOpen, close) {
    // Back button pressed: close the viewer
    useEffect(() => {
        if (!isOpen)
            return;
        const onPop = () => close();
        window.addEventListener('popstate', onPop);
        return () => window.removeEventListener('popstate', onPop);
    }, [isOpen, close]);
    // Add one extra history entry, so Back has something to remove
    const markOpen = useCallback(() => {
        window.history.pushState({ ...window.history.state, lightbox: true }, '');
    }, []);
    // Closing by button: remove that extra entry (this triggers the listener above)
    const requestClose = useCallback(() => {
        if (window.history.state?.lightbox)
            window.history.back();
        else
            close();
    }, [close]);
    return { markOpen, requestClose };
}

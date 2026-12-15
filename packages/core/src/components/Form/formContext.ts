import { createContext, useContext } from 'react';

/** What a form tells the pieces inside it: whether it's being sent. */
export const FormContext = createContext<{ busy: boolean }>({ busy: false });

export const useFormBusy = () => useContext(FormContext).busy;

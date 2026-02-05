declare module 'katex/dist/contrib/auto-render' {
    import { KatexOptions } from 'katex';

    interface AutoRenderOptions extends KatexOptions {
        delimiters?: {
            left: string;
            right: string;
            display: boolean;
        }[];
        ignoredTags?: string[];
        ignoredClasses?: string[];
        errorCallback?: (msg: string, err: Error) => void;
        preProcess?: (math: string) => string;
    }

    function renderMathInElement(elem: HTMLElement, options?: AutoRenderOptions): void;
    export default renderMathInElement;
}

/// <reference types="vite/client" />

// Minimal vuex type shim to work around TS export resolution issues
declare module 'vuex' {
    import type { App, InjectionKey } from 'vue'

    export interface Store<S> {
        state: S
        getters: any
        commit: (type: string, payload?: any, options?: any) => void
        dispatch: (type: string, payload?: any, options?: any) => Promise<any>
        install(app: App, injectKey?: InjectionKey<Store<any>> | string): void
        watch<T>(
            getter: (state: S, getters: any) => T,
            cb: (value: T, oldValue: T) => void,
            options?: any
        ): () => void
    }

    export interface ActionContext<S, R> {
        dispatch: (type: string, payload?: any, options?: any) => Promise<any>
        commit: (type: string, payload?: any, options?: any) => void
        state: S
        getters: any
        rootState: R
        rootGetters: any
    }

    export type GetterTree<S, R> = Record<string, (state: S, getters: any, rootState: R, rootGetters: any) => any>
    export type ActionTree<S, R> = Record<string, (context: ActionContext<S, R>, payload?: any) => any>
    export type MutationTree<S> = Record<string, (state: S, payload?: any) => any>

    export function createStore<S>(options: any): Store<S>
    export function useStore<S = any>(injectKey?: InjectionKey<Store<S>> | string): Store<S>
}

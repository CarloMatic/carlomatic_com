import { renderToString } from 'react-dom/server';
import { MemoryRouter } from 'react-router-dom';
import { AppShell } from './AppShell';

export function renderRoute(url: string): string {
    return renderToString(
        <MemoryRouter initialEntries={[url]}>
            <AppShell />
        </MemoryRouter>
    );
}

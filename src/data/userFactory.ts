import type {RegisterUserPayload} from '../api/types';
import {faker} from "@faker-js/faker";

export function buildUser(overrides: Partial<RegisterUserPayload> = {}): RegisterUserPayload {
    const unique = `${Date.now()}${Math.floor(Math.random() * 1_000)}`;
    return {
        first_name: 'Test',
        last_name: `User${unique.slice(-5)}`,
        dob: '1990-01-01',
        phone: String(faker.phone),
        email: `pw.learner.${unique}@example.com`,
        password: `Pw!${unique}Aa`,
        address: {
            street: faker.location.street(),
            city: faker.location.city(),
            state: faker.location.state(),
            country: faker.location.country(),
            postal_code: faker.location.zipCode(),
        },
        ...overrides,
    };
}

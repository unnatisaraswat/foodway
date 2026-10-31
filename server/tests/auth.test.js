import request from 'supertest'
import mongoose from 'mongoose'
import { MongoMemoryServer } from 'mongodb-memory-server'
import app from '../src/app.js'
import User from '../src/models/User.js'

let mongo

beforeAll(async () => {
  mongo = await MongoMemoryServer.create()
  await mongoose.connect(mongo.getUri())
})

afterAll(async () => {
  await mongoose.disconnect()
  await mongo.stop()
})

describe('Auth API', () => {
  it('registers a user and returns a session cookie', async () => {
    const response = await request(app).post('/api/auth/register').send({
      name: 'Test User', email: 'test@foodway.app', password: 'Test@12345'
    })
    expect(response.status).toBe(201)
    expect(response.headers['set-cookie'][0]).toContain('foodway_token')
  })

  it('rejects duplicate email registration', async () => {
    const response = await request(app).post('/api/auth/register').send({
      name: 'Test User', email: 'test@foodway.app', password: 'Test@12345'
    })
    expect(response.status).toBe(409)
  })

  it('logs in with valid credentials', async () => {
    const response = await request(app).post('/api/auth/login').send({
      email: 'test@foodway.app', password: 'Test@12345'
    })
    expect(response.status).toBe(200)
    expect(response.body.user.email).toBe('test@foodway.app')
  })
})

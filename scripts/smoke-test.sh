#!/usr/bin/env bash

set -e

BASE_URL="http://localhost:3000"

echo "1) Health check"
curl -s "$BASE_URL/api/health"
echo
echo

echo "2) Match config"
curl -s "$BASE_URL/api/match"
echo
echo

echo "3) Login demo user"
LOGIN_RESPONSE=$(curl -s -X POST "$BASE_URL/api/auth/login" \
  -H "Content-Type: application/json" \
  -d '{
    "email": "victor@app0.com",
    "password": "123456"
  }')

TOKEN=$(node -e "const data = JSON.parse(process.argv[1]); console.log(data.token);" "$LOGIN_RESPONSE")

echo "Token generated OK"
echo

echo "4) Auth me"
curl -s "$BASE_URL/api/auth/me" \
  -H "Authorization: Bearer $TOKEN"
echo
echo

echo "5) Public bets"
curl -s "$BASE_URL/api/bets"
echo
echo

echo "6) My bet"
curl -s "$BASE_URL/api/bets/me" \
  -H "Authorization: Bearer $TOKEN"
echo
echo

echo "7) Duplicate bet validation"
curl -s -X POST "$BASE_URL/api/bets" \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer $TOKEN" \
  -d '{
    "goalHalf": "FIRST_HALF",
    "minute": 12,
    "amount": 50
  }'
echo
echo

unset TOKEN
unset LOGIN_RESPONSE

echo "Smoke test completed"

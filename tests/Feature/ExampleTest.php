<?php

it('returns a redirect response for home', function () {
    $response = $this->get('/');

    $response->assertStatus(302);
    $response->assertRedirect(route('civilizations.index'));
});

it('returns a successful response for civilizations', function () {
    $response = $this->get('/civilizations');

    $response->assertStatus(200);
});

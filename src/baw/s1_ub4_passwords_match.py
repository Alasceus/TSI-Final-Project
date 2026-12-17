"""S1-UB4 Passwords match: a sign-up is accepted only when the password and its confirmation are the same text."""

import pytest
from pydantic import ValidationError

from mealie.schema.user.registration import UserRegistrationCreate

# The test cases of S1-UB4: (test case ID, password, password confirmation, accepted)
CASES = [
    ("S1-UB4-TC-1", "Nasi1234", "Nasi1234", True),
    ("S1-UB4-TC-2", "Nasi1234", "Nasi12345", False),
    ("S1-UB4-TC-3", "Nasi1234", "nasi1234", False),
    ("S1-UB4-TC-4", "Nasi1234", "Nasi1234 ", False),  # the confirmation has one space after the text
]

# Precondition: all other sign-up details are valid. The group name satisfies the group_or_token rule.
OTHER_DETAILS = {
    "group": "TSI group",
    "email": "tsi.baw@example.com",
    "username": "tsi_baw",
    "full_name": "TSI BAW",
}


@pytest.mark.parametrize(
    "password, password_confirm, accepted",
    [case[1:] for case in CASES],
    ids=[case[0] for case in CASES],
)
def test_passwords_match(password: str, password_confirm: str, accepted: bool) -> None:
    if accepted:
        sign_up = UserRegistrationCreate(**OTHER_DETAILS, password=password, password_confirm=password_confirm)
        assert sign_up.password == password
        assert sign_up.password_confirm == password_confirm
        return

    with pytest.raises(ValidationError) as error:
        UserRegistrationCreate(**OTHER_DETAILS, password=password, password_confirm=password_confirm)

    errors = error.value.errors()
    assert len(errors) == 1
    assert errors[0]["loc"] == ("password_confirm",)
    assert "passwords do not match" in errors[0]["msg"]

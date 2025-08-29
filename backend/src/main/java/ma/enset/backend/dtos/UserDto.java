package ma.enset.backend.dtos;

import ma.enset.backend.enums.Role;
import ma.enset.backend.entities.User;

public record UserDto(
        Integer id,
        String firstName,
        String lastName,
        String username,
        Role role
) {
     public UserDto(User user){
         this(user.getId(), user.getFirstName(), user.getLastName(), user.getUsername(), user.getRole());
     }
}
